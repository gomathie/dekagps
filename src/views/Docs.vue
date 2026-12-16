<script setup>
/**
 * User guide (/docs, /docs/:version, /docs/:version/:slug).
 *
 * The guide content is generated from the reference documentation export by
 * tools/import-docs.mjs; this view is the reader around it:
 * the navigation tree, search and the article.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  defaultVersion,
  docsPath,
  flattenNav,
  getVersion,
  hasPage,
  loadNav,
  loadPage
} from '../docs/registry.js'
import { docsContentRendered } from '../docs/scroll.js'
import DocsArticle from '../components/docs/DocsArticle.vue'
import DocsSearch from '../components/docs/DocsSearch.vue'
import DocsSidebar from '../components/docs/DocsSidebar.vue'

const route = useRoute()
const router = useRouter()

const nav = ref([])
const page = ref(null)
const isLoading = ref(false)
const sidebarFilter = ref('')
const isSidebarOpen = ref(false)
const layout = ref(null)
let loadedVersion = null

const versionId = computed(() => {
  const requested = route.params.version
  return getVersion(requested) ? requested : defaultVersion
})

const version = computed(() => getVersion(versionId.value))

const slug = computed(() => route.params.slug || '')
const entries = computed(() => flattenNav(nav.value))
const entrySlugs = computed(() => entries.value.map((entry) => entry.slug))
const sectionLabel = 'Documentation'
const sectionPath = '/docs'

const currentIndex = computed(() => entries.value.findIndex((entry) => entry.slug === slug.value))
const previous = computed(() => (currentIndex.value > 0 ? entries.value[currentIndex.value - 1] : null))
const next = computed(() =>
  currentIndex.value > -1 && currentIndex.value < entries.value.length - 1
    ? entries.value[currentIndex.value + 1]
    : null
)

const firstPage = computed(() => entries.value[0] || null)

// The overview's "Start here" list: the guide's own Getting started section.
const startHere = computed(() => entries.value.filter((entry) => entry.ancestors[0] === 'getting-started'))
const pageCount = (count) => `${count} ${count === 1 ? 'page' : 'pages'}`

const sections = computed(() => {
  const counts = new Map()
  for (const entry of entries.value) {
    if (!entry.ancestors.length) continue
    const root = entry.ancestors[0]
    counts.set(root, (counts.get(root) || 0) + 1)
  }
  return entries.value
    .filter((entry) => entry.depth === 0)
    .map((entry) => ({ ...entry, pageCount: (counts.get(entry.slug) || 0) + 1 }))
})

const loadVersion = async () => {
  nav.value = await loadNav(versionId.value)
}

// Each load gets a number, so a slow earlier load cannot replace a newer page.
let loadToken = 0

const loadContent = async () => {
  const token = ++loadToken
  isLoading.value = true
  const loaded = await loadPage(versionId.value, slug.value)
  if (token !== loadToken) return
  isLoading.value = false

  if (!loaded) {
    page.value = null
    document.title = `Page not found | ${sectionLabel} | OneGPS`
    return
  }

  page.value = loaded
  document.title = `${loaded.title} | OneGPS ${sectionLabel}`

  const description = loaded.blocks
    .filter((block) => block.t === 'p')
    .map((block) => block.in.map((node) => node.v || '').join(''))
    .join(' ')
    .slice(0, 155)
  if (description) {
    const tag = document.head.querySelector('meta[name="description"]')
    if (tag) tag.setAttribute('content', description)
  }
}

// Keyed on the path, not the full URL: following a #heading link on the same
// page must not reload the article (the router scrolls to the heading itself).
watch(
  () => route.path,
  async (path) => {
    if (route.params.version && !getVersion(route.params.version)) {
      await router.replace({
        path: docsPath(defaultVersion, hasPage(defaultVersion, slug.value) ? slug.value : ''),
        hash: route.hash,
        query: route.query
      })
      return
    }

    if (versionId.value !== loadedVersion) {
      loadedVersion = versionId.value
      sidebarFilter.value = ''
      await loadVersion()
    }

    if (slug.value) await loadContent()
    else {
      loadToken++
      isLoading.value = false
      page.value = null
    }
    if (route.path !== path) return

    isSidebarOpen.value = false
    // The router waits for this before restoring a position or opening a #heading.
    await nextTick()
    docsContentRendered(path, layout.value)
  },
  { immediate: true }
)

// The navigation drawer covers the page on small screens; like the site menu
// (Navbar.vue), the page behind it must not scroll.
// Focus moves into the drawer when it opens and back to its button when it closes.
const drawerClose = ref(null)
const drawerToggle = ref(null)
watch(isSidebarOpen, async (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  // Checked before the drawer hides: afterwards its focused element is gone.
  const focusWasInDrawer = aside.value?.contains(document.activeElement)
  await nextTick()
  if (open) drawerClose.value?.focus()
  else if (focusWasInDrawer) drawerToggle.value?.focus({ preventScroll: true })
})

const print = () => window.print()

function goToResult() {
  isSidebarOpen.value = false
}

/**
 * Keyboard shortcut: '/' focuses the search field, like most documentation
 * sites. Ignored while typing in another field.
 */
function onKeydown(event) {
  if (event.key === 'Escape' && isSidebarOpen.value) {
    isSidebarOpen.value = false
    return
  }
  if (event.key !== '/' || event.metaKey || event.ctrlKey) return
  const tag = document.activeElement?.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA') return
  const input = document.getElementById('docs-search-input')
  if (input) {
    event.preventDefault()
    input.focus()
  }
}

/**
 * The sidebar has no scroll box of its own. When it is taller than the window it
 * scrolls with the page and then sticks with its bottom edge in view; CSS cannot
 * read an element's own height, so it is measured here (see .docs-aside).
 */
const aside = ref(null)
const asideHeight = ref(0)
let asideObserver = null

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  asideObserver = new ResizeObserver(([entry]) => {
    asideHeight.value = Math.ceil(entry.borderBoxSize?.[0]?.blockSize ?? entry.target.offsetHeight)
  })
  asideObserver.observe(aside.value)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  asideObserver?.disconnect()
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <div class="docs">
    <!-- On a guide page the article has its own title and breadcrumbs, so the
         hero shrinks to search + tabs and the content starts above the fold. -->
    <section class="docs-hero" :class="{ 'docs-hero--compact': slug }">
      <div class="container">
        <template v-if="!slug">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <router-link to="/">Home</router-link>
            <span aria-hidden="true">/</span>
            <span>{{ sectionLabel }}</span>
          </nav>
          <h1>OneGPS documentation</h1>
          <p class="lead">
            The complete product documentation: every screen, module and integration of the OneGPS
            platform, from first login to advanced configuration.
          </p>
        </template>

        <div class="docs-hero__controls">
          <div class="docs-version">
            <span>Version</span>
            <strong>{{ version.label }}</strong>
          </div>
          <DocsSearch
            :version-id="versionId"
            :allowed-slugs="entrySlugs"
            scope-label="documentation"
            @navigate="goToResult"
          />
        </div>

        <nav class="docs-tabs" aria-label="Documentation sections">
          <router-link
            to="/docs"
            class="is-active"
            aria-current="page"
          >
            <i class="fas fa-book" aria-hidden="true"></i>
            Documentation
          </router-link>
          <router-link
            to="/docs/api"
          >
            <i class="fas fa-code" aria-hidden="true"></i>
            API Reference
          </router-link>
        </nav>
      </div>
    </section>

    <div ref="layout" class="container docs-layout">
      <aside
        ref="aside"
        class="docs-aside"
        :class="{ 'is-open': isSidebarOpen }"
        :style="{ '--docs-aside-height': `${asideHeight}px` }"
      >
        <div class="docs-aside__inner">
          <div class="docs-aside__head">
            <span>{{ sectionLabel }}</span>
            <button
              ref="drawerClose"
              type="button"
              class="docs-aside__close"
              aria-label="Close navigation"
              @click="isSidebarOpen = false"
            >
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>
          <input
            v-model="sidebarFilter"
            type="search"
            class="form-control docs-aside__filter"
            placeholder="Filter pages…"
            :aria-label="`Filter ${sectionLabel} pages`"
          />
          <DocsSidebar
            :version-id="versionId"
            :entries="entries"
            :active-slug="slug"
            :filter="sidebarFilter"
          />
        </div>
      </aside>

      <main class="docs-main">
        <button
          ref="drawerToggle"
          type="button"
          class="docs-aside__toggle"
          :aria-expanded="isSidebarOpen"
          aria-controls="docs-navigation"
          @click="isSidebarOpen = true"
        >
          <i class="fas fa-list" aria-hidden="true"></i>
          Browse documentation
        </button>

        <!-- Only on the first load: later pages replace the current one once loaded,
             so the reader never sees the article disappear. -->
        <p v-if="isLoading && !page" class="docs-state">Loading…</p>

        <DocsArticle
          v-else-if="page"
          :page="page"
          :version="version"
          :section-label="sectionLabel"
          :section-path="sectionPath"
          :previous="previous"
          :next="next"
          @print="print"
        />

        <div v-else-if="slug" class="docs-state">
          <h2>This page is not part of version {{ version.label }}</h2>
          <p>
            It may have been renamed or removed from the guide.
          </p>
          <router-link v-if="firstPage" :to="docsPath(versionId, firstPage.slug)" class="btn-primary">
            Start reading the {{ version.label }} guide
          </router-link>
        </div>

        <div v-else class="docs-overview">
          <h2 class="section-title">Browse the documentation</h2>
          <p class="lead docs-overview__lead">
            Version {{ version.label }} documents {{ entries.length }} guide pages across
            {{ sections.length }} sections. New to OneGPS? Start with the first steps below, or search
            for a task.
          </p>

          <template v-if="startHere.length">
            <h3 class="docs-overview__heading">Start here</h3>
            <ol class="docs-overview__steps">
              <li v-for="entry in startHere" :key="entry.slug">
                <router-link :to="docsPath(versionId, entry.slug)">{{ entry.title }}</router-link>
              </li>
            </ol>
          </template>

          <h3 class="docs-overview__heading">All sections</h3>
          <ul class="docs-overview__sections">
            <li v-for="entry in sections" :key="entry.slug">
              <router-link :to="docsPath(versionId, entry.slug)">
                {{ entry.title }}
                <span>{{ pageCount(entry.pageCount) }}</span>
              </router-link>
            </li>
          </ul>

          <router-link v-if="firstPage" :to="docsPath(versionId, firstPage.slug)" class="btn-primary">
            Start with “{{ firstPage.title }}”
          </router-link>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.docs {
  background: var(--bg-primary);
  min-height: 100vh;
}

/* Navigation, text and the "On this page" rail need more room than the
   marketing pages' 1140px container. */
.container {
  max-width: 1400px;
}

.docs-hero {
  padding: 9rem 0 3rem;
  background:
    radial-gradient(900px 420px at 12% -10%, rgba(230, 172, 3, 0.16), transparent 60%),
    linear-gradient(180deg, rgba(0, 23, 45, 0.96), rgba(0, 16, 34, 1));
  border-bottom: 1px solid var(--border-light);
}

.docs-hero--compact {
  padding: 7.5rem 0 0;
}

.docs-hero--compact .docs-tabs {
  margin-top: 1.25rem;
}

.docs-hero h1 {
  font-size: 2.375rem;
  margin-bottom: 0.75rem;
  letter-spacing: 1px;
}

.docs-hero .lead {
  max-width: 680px;
  margin-bottom: 2rem;
}

.docs-hero__controls {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 1.5rem;
  align-items: end;
}

.docs-tabs {
  display: flex;
  gap: 1.75rem;
  margin-top: 2.25rem;
  border-bottom: 1px solid var(--border-light);
}

.docs-tabs a {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 0;
  border-bottom: 2px solid transparent;
  color: var(--text-secondary);
  font-family: var(--font-heading);
  font-size: 0.88rem;
}

.docs-tabs a:hover,
.docs-tabs a.is-active {
  border-bottom-color: var(--accent-gold);
  color: var(--accent-gold);
}

.docs-version span {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.7rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 0.5rem;
}

.docs-version strong {
  display: block;
  color: var(--accent-gold);
  font-size: 1.1rem;
  padding: 0.6rem 0;
}

.docs-layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 3.5rem;
  align-items: start;
  /* vertical only: the container's own side padding keeps phone margins */
  padding-top: 3rem;
  /* a new page opens here, just below the fixed navbar (see src/docs/scroll.js) */
  scroll-margin-top: 4.5rem;
  padding-bottom: 6rem;
}

/* Sticky belongs on the grid item: the inner box filled the aside exactly, so a
   sticky inner element had no room to move and scrolled away with the page. */
.docs-aside {
  position: sticky;
  /* 6rem below the navbar; when taller than the window, pinned by its bottom edge instead */
  top: min(6rem, calc(100vh - var(--docs-aside-height, 0px) - 1.5rem));
  align-self: start;
}

.docs-aside__inner {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-right: 1.25rem;
  border-right: 1px solid var(--border-light);
}

/* drawer header: only shown when the sidebar is the small-screen drawer */
.docs-aside__head {
  display: none;
}

.docs-aside__filter {
  padding: 0.6rem 0.85rem;
  font-size: 0.85rem;
}

.docs-aside__toggle {
  display: none;
  width: 100%;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 1.5rem;
  padding: 0.75rem 1rem;
  background: var(--glass-bg);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  color: var(--text-primary);
  font-family: var(--font-heading);
  font-size: 0.85rem;
  cursor: pointer;
}

.docs-state {
  color: var(--text-secondary);
}

.docs-state h2 {
  color: var(--text-primary);
  font-size: 1.35rem;
  margin-bottom: 0.75rem;
}

.docs-state p {
  margin-bottom: 1.5rem;
}

.docs-overview__lead {
  margin-bottom: 2rem;
}

.docs-overview__heading {
  font-size: 1.125rem;
  margin-bottom: 1rem;
}

.docs-overview__steps {
  margin: 0 0 2.5rem;
  padding: 0;
  list-style: none;
  counter-reset: step;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem;
}

.docs-overview__steps a {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  height: 100%;
  padding: 0.9rem 1rem;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  background: var(--glass-bg);
  color: var(--text-primary);
  font-size: 0.9rem;
  transition: var(--transition-fast);
}

.docs-overview__steps a::before {
  counter-increment: step;
  content: counter(step);
  flex: 0 0 1.75rem;
  height: 1.75rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(230, 172, 3, 0.14);
  color: var(--accent-gold);
  font-family: var(--font-heading);
  font-size: 0.8rem;
}

.docs-overview__steps a:hover {
  border-color: var(--border-gold);
}

.docs-overview__sections {
  list-style: none;
  margin: 0 0 2.5rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 0.5rem;
}

.docs-overview__sections a {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 0.9rem;
  transition: var(--transition-fast);
}

.docs-overview__sections a:hover {
  border-color: var(--border-gold);
  color: var(--text-primary);
}

.docs-overview__sections span {
  flex: 0 0 auto;
  color: var(--text-muted);
  font-size: 0.75rem;
}

@media (max-width: 992px) {
  .docs-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }

  .docs-aside {
    position: fixed;
    inset: 0;
    z-index: 1100;
    display: none;
    padding: 1.25rem 1.5rem 1.5rem;
    background: rgba(0, 10, 22, 0.97);
    backdrop-filter: blur(10px);
    overflow-y: auto;
  }

  .docs-aside.is-open {
    display: block;
  }

  .docs-aside__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: var(--text-primary);
    font-family: var(--font-heading);
    font-size: 1rem;
  }

  .docs-aside__close {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border: 1px solid var(--border-light);
    border-radius: var(--radius-md);
    background: none;
    color: var(--text-primary);
    font-size: 1.1rem;
    cursor: pointer;
  }

  .docs-aside__close:hover,
  .docs-aside__close:focus-visible {
    border-color: var(--border-gold);
    color: var(--accent-gold);
  }

  .docs-aside__inner {
    padding-right: 0;
    border-right: none;
  }

  /* stays under the navbar, so the navigation opens from anywhere in a long article */
  .docs-aside__toggle {
    display: inline-flex;
    position: sticky;
    top: 4.75rem;
    z-index: 10;
    background: var(--bg-primary);
  }

  .docs-hero__controls {
    grid-template-columns: minmax(0, 1fr);
  }

  /* the article breadcrumb already names the version */
  .docs-hero--compact .docs-version {
    display: none;
  }
}

@media (max-width: 640px) {
  .docs-hero {
    padding-top: 7rem;
  }

  .docs-hero--compact {
    padding-top: 6rem;
  }

  .docs-hero h1 {
    font-size: 1.85rem;
  }
}
</style>

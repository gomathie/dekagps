<script setup>
/**
 * Renders the block tree of one guide page. Recursive: lists, table cells and
 * quotes contain block trees of their own.
 *
 * Screenshots open in a lightbox — the mirrored images are downscaled to 900px
 * wide, which is too small to read UI labels on a phone.
 */
import { computed, onBeforeUnmount, ref } from 'vue'
import DocsInline from './DocsInline.vue'

defineOptions({ name: 'DocsBlocks' })

const props = defineProps({
  blocks: { type: Array, default: () => [] }
})

/**
 * Images are rendered as figure groups. Phone screenshots (portrait) that follow
 * each other form one group and sit side by side, like the steps of a mobile
 * flow, instead of one tall screenshot per row.
 */
const isPhoneShot = (block) => block.t === 'img' && block.h > block.w * 1.3

const items = computed(() => {
  const out = []
  for (const block of props.blocks) {
    if (block.t !== 'img') {
      out.push(block)
      continue
    }
    const phone = isPhoneShot(block)
    const last = out[out.length - 1]
    if (phone && last?.t === 'figures' && last.phone) last.images.push(block)
    else out.push({ t: 'figures', phone, images: [block] })
  }
  return out
})

const zoomed = ref(null)

/**
 * The source tool used tables for layout. A one-row, two-cell table whose first
 * cell is empty held a note icon: it is a callout. A table whose rows all have a
 * single cell only stacks content (a screenshot with its text). Only the rest
 * are data tables.
 */
const isBlankCell = (cell) =>
  cell.every((block) => block.t === 'p' && block.in.every((node) => node.t === 'text' && !(node.v || '').trim()))

// Callout markers in the source screenshots are captioned "1.", "2." ... ; not worth showing.
const hasCaption = (block) => Boolean(block.alt) && !/^\d+\.?$/.test(block.alt.trim())

function tableKind(block) {
  const [first] = block.rows
  if (block.rows.length === 1 && first.length === 2 && isBlankCell(first[0])) return 'callout'
  if (block.rows.every((row) => row.length === 1)) return 'stack'
  return 'table'
}

function openImage(node) {
  zoomed.value = node
  document.body.style.overflow = 'hidden'
  window.addEventListener('keydown', onKeydown)
}

function closeImage() {
  zoomed.value = null
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
}

function onKeydown(event) {
  if (event.key === 'Escape') closeImage()
}

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <template v-for="(block, index) in items" :key="index">
    <component
      :is="`h${block.lvl}`"
      v-if="block.t === 'h'"
      :id="block.id"
      class="docs-heading"
      :class="`docs-heading--${block.lvl}`"
    >
      <DocsInline :nodes="block.in" />
      <a class="docs-heading__link" :href="`#${block.id}`" :aria-label="`Link to ${block.id}`">#</a>
    </component>

    <p v-else-if="block.t === 'p'" class="docs-p"><DocsInline :nodes="block.in" /></p>

    <component
      :is="block.ordered ? 'ol' : 'ul'"
      v-else-if="block.t === 'list'"
      class="docs-list"
      :start="block.start"
    >
      <li v-for="(item, itemIndex) in block.items" :key="itemIndex">
        <DocsBlocks :blocks="item" />
      </li>
    </component>

    <div v-else-if="block.t === 'figures'" class="docs-figures" :class="{ 'docs-figures--phone': block.phone }">
      <figure v-for="(image, imageIndex) in block.images" :key="imageIndex" class="docs-figure">
        <button type="button" class="docs-figure__trigger" @click="openImage(image)">
          <img
            :src="image.src"
            :alt="image.alt || ''"
            :width="image.w"
            :height="image.h"
            loading="lazy"
            decoding="async"
          />
        </button>
        <figcaption v-if="hasCaption(image)">{{ image.alt }}</figcaption>
      </figure>
    </div>

    <aside v-else-if="block.t === 'table' && tableKind(block) === 'callout'" class="docs-callout">
      <i class="fas fa-circle-info docs-callout__icon" aria-hidden="true"></i>
      <div class="docs-callout__body"><DocsBlocks :blocks="block.rows[0][1]" /></div>
    </aside>

    <div v-else-if="block.t === 'table' && tableKind(block) === 'stack'" class="docs-stack">
      <DocsBlocks v-for="(row, rowIndex) in block.rows" :key="rowIndex" :blocks="row[0]" />
    </div>

    <div v-else-if="block.t === 'table'" class="docs-table-wrap">
      <table class="docs-table">
        <thead v-if="block.header">
          <tr>
            <th v-for="(cell, cellIndex) in block.rows[0]" :key="cellIndex">
              <DocsBlocks :blocks="cell" />
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rowIndex) in block.header ? block.rows.slice(1) : block.rows" :key="rowIndex">
            <td v-for="(cell, cellIndex) in row" :key="cellIndex">
              <DocsBlocks :blocks="cell" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <pre v-else-if="block.t === 'code'" class="docs-code"><code>{{ block.v }}</code></pre>

    <blockquote v-else-if="block.t === 'quote'" class="docs-quote">
      <DocsBlocks :blocks="block.blocks" />
    </blockquote>

    <figure v-else-if="block.t === 'embed'" class="docs-embed">
      <a :href="block.href" target="_blank" rel="noopener noreferrer">{{ block.label }}</a>
    </figure>

    <hr v-else-if="block.t === 'hr'" class="docs-hr" />

  </template>

  <!-- one lightbox per block list, not one per block -->
  <Teleport to="body">
    <div v-if="zoomed" class="docs-lightbox" role="dialog" aria-modal="true" @click.self="closeImage">
      <button type="button" class="docs-lightbox__close" aria-label="Close image" @click="closeImage">
        &times;
      </button>
      <img :src="zoomed.src" :alt="zoomed.alt || ''" />
      <p v-if="zoomed.alt" class="docs-lightbox__caption">{{ zoomed.alt }}</p>
    </div>
  </Teleport>
</template>

<style scoped>
.docs-heading {
  scroll-margin-top: 7rem;
}

/* A rule above each section makes long pages easy to scan. */
.docs-heading--2 {
  font-size: 1.6rem;
  margin: 3rem 0 1rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-light);
}

.docs-heading--3 {
  font-size: 1.25rem;
  margin: 2rem 0 0.75rem;
  color: var(--accent-gold);
}

.docs-heading--4 {
  font-size: 1.05rem;
  margin: 1.5rem 0 0.5rem;
}

.docs-heading__link {
  margin-left: 0.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
  opacity: 0;
  transition: var(--transition-fast);
}

.docs-heading:hover .docs-heading__link,
.docs-heading__link:focus {
  opacity: 1;
}

.docs-p {
  color: var(--text-secondary);
  font-size: 1.0625rem;
  line-height: 1.75;
  margin-bottom: 1.1rem;
}

.docs-list {
  margin: 0 0 1.25rem 1.25rem;
  color: var(--text-secondary);
  font-size: 1.0625rem;
  line-height: 1.75;
}

.docs-list li {
  margin-bottom: 0.35rem;
}

.docs-list li::marker {
  color: var(--accent-gold);
}

.docs-list ::v-deep(.docs-p) {
  margin-bottom: 0.5rem;
}

.docs-list ::v-deep(.docs-list) {
  margin-bottom: 0;
}

.docs-figures {
  margin: 1.75rem 0;
}

/* Phone screenshots: shown at phone size, side by side when there are several. */
.docs-figures--phone {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  align-items: flex-start;
}

.docs-figures--phone .docs-figure {
  flex: 0 1 230px;
  min-width: 0;
}

/* Never wider than the screenshot itself: stretching a 250px phone screen to
   the column width made it taller than the window. */
.docs-figure__trigger {
  display: block;
  width: fit-content;
  max-width: 100%;
  padding: 0;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  background: rgba(0, 0, 0, 0.25);
  cursor: zoom-in;
  overflow: hidden;
}

.docs-figure__trigger img {
  display: block;
  max-width: 100%;
  height: auto;
}

.docs-figures--phone .docs-figure__trigger,
.docs-figures--phone .docs-figure__trigger img {
  width: 100%;
}

.docs-figure figcaption {
  margin-top: 0.5rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.docs-table-wrap {
  overflow-x: auto;
  margin: 1.75rem 0;
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
}

.docs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.88rem;
}

.docs-table th,
.docs-table td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid var(--border-light);
  vertical-align: top;
  color: var(--text-secondary);
}

.docs-table th {
  background: rgba(230, 172, 3, 0.08);
  color: var(--text-primary);
  font-family: var(--font-heading);
  font-size: 0.8rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.docs-table ::v-deep(.docs-p) {
  margin-bottom: 0;
}

.docs-table ::v-deep(.docs-list) {
  margin-bottom: 0;
}

.docs-code {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-md);
  padding: 1rem 1.25rem;
  overflow-x: auto;
  font-size: 0.85rem;
  color: var(--accent-gold-light);
  margin-bottom: 1.5rem;
}

.docs-callout {
  display: flex;
  gap: 0.85rem;
  margin: 1.5rem 0;
  padding: 1rem 1.25rem;
  border: 1px solid rgba(230, 172, 3, 0.25);
  border-radius: var(--radius-md);
  background: rgba(230, 172, 3, 0.06);
}

.docs-callout__icon {
  flex: 0 0 1.75rem;
  height: 1.75rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(230, 172, 3, 0.16);
  color: var(--accent-gold);
  font-size: 0.85rem;
}

.docs-callout__body {
  min-width: 0;
}

.docs-callout__body :deep(.docs-p:last-child),
.docs-callout__body :deep(.docs-list:last-child) {
  margin-bottom: 0;
}

.docs-stack {
  margin: 1.5rem 0;
}

.docs-quote {
  position: relative;
  border: 1px solid var(--border-light);
  background: rgba(230, 172, 3, 0.04);
  padding: 1.25rem 1.5rem 1.25rem 3.25rem;
  border-radius: var(--radius-md);
  margin-bottom: 1.5rem;
}

.docs-quote::before {
  content: '\201C';
  position: absolute;
  top: 0.35rem;
  left: 1rem;
  color: var(--accent-gold);
  font-family: Georgia, serif;
  font-size: 2.75rem;
  line-height: 1;
}

.docs-embed a {
  display: inline-block;
  border: 1px solid var(--border-gold);
  border-radius: var(--radius-md);
  padding: 0.75rem 1.25rem;
  color: var(--accent-gold);
}

.docs-hr {
  border: none;
  border-top: 1px solid var(--border-light);
  margin: 2.5rem 0;
}
</style>

<style>
/* The lightbox is teleported to <body>, so it cannot be scoped. */
.docs-lightbox {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 2rem;
  background: rgba(0, 8, 18, 0.94);
  backdrop-filter: blur(6px);
}

.docs-lightbox img {
  max-width: 100%;
  max-height: 82vh;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-elevated);
}

.docs-lightbox__caption {
  color: var(--text-secondary);
  font-size: 0.85rem;
  max-width: 900px;
  text-align: center;
}

.docs-lightbox__close {
  position: absolute;
  top: 1rem;
  right: 1.25rem;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border-light);
  background: rgba(0, 23, 45, 0.8);
  color: var(--text-primary);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.docs-lightbox__close:hover {
  border-color: var(--border-gold);
  color: var(--accent-gold);
}
</style>

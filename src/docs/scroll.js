/**
 * Scroll positions for documentation pages.
 *
 * A guide page renders its content after the navigation has finished (the page
 * chunk is loaded on demand), so the router cannot scroll immediately: the
 * #heading does not exist yet and a saved Back/Forward position would be clamped
 * to the height of the previous page. The router's scrollBehavior hands the
 * decision to `docsScrollBehavior`, which waits until Docs.vue reports through
 * `docsContentRendered` that the requested page is on screen.
 */

export const DOCS_ROUTE_NAMES = new Set(['Docs', 'DocsVersion', 'DocsPage'])

let pending = null
let renderedPath = null
let renderedAnchor = null

function headingPosition(hash, smooth) {
  const element = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!element) return false
  // Honour the heading's scroll-margin-top (the fixed navbar), like scrollIntoView does.
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0
  return {
    top: element.getBoundingClientRect().top + window.scrollY - margin,
    behavior: smooth ? 'smooth' : 'instant'
  }
}

/**
 * Where a new page opens when the reader comes from another documentation page:
 * at the start of the content (`anchor`, minus its scroll-margin-top), not the
 * top of the window. Jumping back above the search and tabs on every click made
 * each page look as if the whole site had loaded again. A reader who is still
 * above the content keeps their place.
 */
function contentTop(anchor) {
  if (!anchor) return 0
  const margin = parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0
  const top = anchor.getBoundingClientRect().top + window.scrollY - margin
  return Math.max(0, Math.min(window.scrollY, top))
}

// A new page or a Back/Forward step lands at once; 'instant' is explicit because
// style.css makes the whole document scroll smoothly by default.
function position(to, from, savedPosition, smooth, anchor) {
  if (savedPosition) return { ...savedPosition, behavior: 'instant' }
  if (to.hash) return headingPosition(to.hash, smooth)
  const fromDocs = DOCS_ROUTE_NAMES.has(from.name)
  return { top: fromDocs ? contentTop(anchor) : 0, behavior: 'instant' }
}

/** Called by the router for every navigation that ends on a documentation route. */
export function docsScrollBehavior(to, from, savedPosition) {
  // Only the #hash changed: the page is already rendered, glide to the heading.
  if (from.path === to.path && DOCS_ROUTE_NAMES.has(from.name)) {
    return position(to, from, savedPosition, true, renderedAnchor)
  }
  if (renderedPath === to.path) return position(to, from, savedPosition, false, renderedAnchor)

  // A newer navigation replaces one that is still waiting for its content.
  pending?.resolve(false)
  return new Promise((resolve) => {
    pending = { resolve, to, from, savedPosition }
  })
}

/** A navigation has started: whatever was rendered belongs to the previous route. */
export function resetDocsRendered() {
  renderedPath = null
}

/**
 * Docs.vue calls this once the content for `path` is in the DOM; `anchor` is
 * the element where the content starts.
 */
export function docsContentRendered(path, anchor) {
  renderedPath = path
  renderedAnchor = anchor
  if (!pending || pending.to.path !== path) return
  const { resolve, to, from, savedPosition } = pending
  pending = null
  resolve(position(to, from, savedPosition, false, anchor))
}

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

// A new page or a Back/Forward step lands at once; 'instant' is explicit because
// style.css makes the whole document scroll smoothly by default.
function position(to, savedPosition, smooth) {
  if (savedPosition) return { ...savedPosition, behavior: 'instant' }
  if (to.hash) return headingPosition(to.hash, smooth)
  return { top: 0, behavior: 'instant' }
}

/** Called by the router for every navigation that ends on a documentation route. */
export function docsScrollBehavior(to, from, savedPosition) {
  // Only the #hash changed: the page is already rendered, glide to the heading.
  if (from.path === to.path && DOCS_ROUTE_NAMES.has(from.name)) {
    return position(to, savedPosition, true)
  }
  if (renderedPath === to.path) return position(to, savedPosition, false)

  // A newer navigation replaces one that is still waiting for its content.
  pending?.resolve(false)
  return new Promise((resolve) => {
    pending = { resolve, to, savedPosition }
  })
}

/** A navigation has started: whatever was rendered belongs to the previous route. */
export function resetDocsRendered() {
  renderedPath = null
}

/** Docs.vue calls this once the content for `path` is in the DOM. */
export function docsContentRendered(path) {
  renderedPath = path
  if (!pending || pending.to.path !== path) return
  const { resolve, to, savedPosition } = pending
  pending = null
  resolve(position(to, savedPosition, false))
}

# OneGPS Website

Modern, high-performance website for OneGPS telematics, vehicle tracking, and IoT solutions.

## Tech Stack
- **Framework**: [Vue 3](https://vuejs.org/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **Bundler & Dev Server**: [Vite](https://vite.dev/)
- **Styling**: Vanilla CSS (glassmorphism & dark aesthetic)

## Project Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | URL that receives contact and demo requests from `src/components/ContactForm.vue`. |

Create a local `.env` (or `.env.local`) file in the project root:

```bash
# Any backend that accepts a JSON POST works, e.g. a Formspree form
VITE_CONTACT_ENDPOINT=https://formspree.io/f/<your-form-id>
```

The form POSTs `application/json` with the payload `{ name, email, subject, message, page }`.
Vite only exposes `VITE_`-prefixed variables to the browser bundle, so this file must never
contain secrets. When `VITE_CONTACT_ENDPOINT` is empty or the request fails, the form offers a
pre-filled `mailto:` fallback to `info@onegps.africa` rather than reporting a false success.

## User Guide (`/docs`)

The product documentation is part of the site: `/docs` and `/docs/:slug`. It has
521 pages, 613 local article references, search, a navigation tree, previous/next paging and printing.
The URLs carry no version; old `/docs/7.10/...` links redirect to the same page.

OneGPS is white-label, so the guide contains only what OneGPS offers. To keep a source page
out of every future import, add its slug to `EXCLUDED_BRANCHES` in `tools/import-docs.mjs`
(the page and its children); to remove a passage or a mention inside a kept page, add a
`CONTENT_RULES` entry. A rule that no longer matches stops the import, so changes in the source are noticed.

The structured API reference is available separately at `/docs/api` (NextGen v3),
`/docs/api/v3` and `/docs/api/v2`. It includes 96 v3 endpoints and 74 v2 endpoints,
with category search, method badges, parameter tables, copyable URLs and cURL,
JavaScript and Python examples. API examples use `https://onegps.africa` throughout.

All of it is generated and committed:

| Path | Contents |
| --- | --- |
| `tools/import-docs.mjs` | Importer: crawls the reference documentation, converts pages to structured blocks, rewrites internal links, white-labels the copy, mirrors and re-encodes images. |
| `src/docs/**` | Generated content: `versions.js`, `pages.js`, `content/<version>/chunk-*.js`, `nav/`, `search/`. Never edit by hand. |
| `src/docs/registry.js` | Hand-written runtime loader used by the docs view. |
| `public/docs-assets/images/**` | Referenced guide screenshots (3 082 files, ~72.5 MB). |
| `tools/check-docs.mjs` | Verification: all page references and images, data consistency, SSR rendering and white-label rules. |
| `tools/white-label.mjs` | The white-label rules (brand words, source hosts, identifiers, e-mail addresses), shared by the importer and the screenshot rebrand. |
| `tools/rebrand-images.mjs` + `.ps1` | White-labels the screenshots themselves: replaces the source logo, "Pilot" wording and addresses, pixelates readable Cyrillic, and reports what needs a person. |
| `tools/import-api-reference.mjs` | Imports and white-labels the structured v2/v3 API datasets from the standalone API documentor. |
| `src/api/data/**` | Generated v2/v3 endpoint definitions used by the API portal. |
| `tools/check-api-reference.mjs` | Verifies endpoint counts, required fields and OneGPS-only addresses/branding. |

```bash
# Re-import the guide (reference host must be reachable; HTML is cached, ~45 s on a repeat run)
npm run import:docs

# Verify the imported guide (navigation/map/index consistency, rendering, images, links)
npm run check:docs

# White-label the screenshots (incremental: only new or changed images are scanned;
# Windows only). Review the report it prints: node_modules/.cache/docs-rebrand/report.html
npm run rebrand:docs-images

# Import structured API data from the sibling API documentor project
npm run import:api -- "C:\path\to\api-documentor"

# Verify the API datasets
npm run check:api
```

Reference HTML is cached under `node_modules/.cache/docs-import` (not committed); the generated
output is committed, so an import is only needed when the source documentation changes.
See [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) for the content model, the white-label rule
set and known limitations. After a fresh image import (`import:docs -- --fresh`), run
`rebrand:docs-images` again: the importer mirrors the original screenshots.

## Analytics & Tracking (Google Tag)

Every HTML page and template in this project must include the official Google Tag (`gtag.js` - ID: `G-F5BVYX6K72`) placed immediately after the opening `<head>` tag.

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-F5BVYX6K72"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-F5BVYX6K72');
</script>
```

> **Note**: Do not add more than one Google tag to any page. For agent instructions, refer to [`agents.md`](file:///c:/Users/gomat/Downloads/DEV%20PROJECTS/onegps/agents.md) and [`agent-instructions.md`](file:///c:/Users/gomat/Downloads/DEV%20PROJECTS/onegps/agent-instructions.md).

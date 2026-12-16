# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Screenshot white-labeling:** `tools/rebrand-images.mjs` (`npm run rebrand:docs-images`) scans the 3 082 User Guide screenshots, redraws the source logo as the OneGPS header logo, replaces the source product name with OneGPS (case and punctuation kept), and pixelates confidently read Russian text. Text is found with OCR (tesseract.js, English + Russian); edits are drawn by `tools/rebrand-images.ps1` (GDI+). Uncertain matches are left untouched and listed, with before/after crops, in a review report under `node_modules/.cache/docs-rebrand/`; low-confidence Russian text is listed as a screenshot retake list. Re-runs skip unchanged screenshots.
- **GSAP fleet hero animation:** Added GSAP-powered vehicle, truck, route, signal, and telemetry animations to the image-free homepage hero, with responsive positioning and reduced-motion handling.
- **Standalone API portal:** Added `/docs/api`, `/docs/api/v2` and `/docs/api/v3` using the white-labeled API documentor layout, with 74 Standard API v2 endpoints, 96 NextGen API v3 endpoints, category navigation, endpoint search, parameter tables, copy controls and cURL/JavaScript/Python examples.
- **API data pipeline:** Added `tools/import-api-reference.mjs` and `tools/check-api-reference.mjs`; imported endpoint data is normalized to `https://onegps.africa` and rejects source-brand text, placeholders and non-OneGPS hosts.
- **User Guide (`/docs`):** The OneGPS 7.10 product documentation is part of the site. Three routes (`/docs`, `/docs/:version`, `/docs/:version/:slug`) render 574 guide pages with a collapsible navigation tree, an on-page heading list, previous/next paging and a print stylesheet. Linked from the navbar *Resources* dropdown and the footer *Company* column.
- **Guide search:** Per-version full-text index (title, headings, body), ranked results with surrounding text, keyboard navigable (`/` focuses the field, arrows/Enter/Escape), loaded lazily on first search so it costs nothing until used.
- **Documentation pipeline:** `tools/import-docs.mjs` crawls the upstream documentation export once, converts every page to a typed block tree, rewrites internal links to SPA routes and slugs, white-labels the copy, mirrors and re-encodes the screenshots, and writes the generated ES modules under `src/docs/**` + `public/docs-assets/images/**`. `npm run import:docs` re-runs it (HTML is cached, so a repeat import takes ~45 s).
- **Documentation verification:** `tools/check-docs.mjs` (`npm run check:docs`) checks every page, article link target and image file, and SSR-renders nine representative pages. It also verifies published versions, navigation/search consistency and white-label rules, exiting non-zero on failure.
- **Print support for the guide:** `@media print` rules in `src/style.css` replace the reference's separate print pages with clean black-on-white output (chrome, sidebar and pager hidden, figures and table rows kept off page boundaries).

### Changed
- **Shared white-label rules:** The brand, URL and identifier replacement rules moved from `tools/import-docs.mjs` to `tools/white-label.mjs`, used by both the docs importer and the screenshot tool. New rules: source-domain e-mail addresses become `support@onegps.africa`, `pilot.*` hosts become `onegps.africa`, and PilotBot/PilotTracker become OneGPSBot/OneGPS Tracker.
- **Hero realism pass:** Expanded the GSAP scene into a full map-style operations view with grid texture, road corridors, district labels, distributed fleet vehicles, telemetry, and fleet-status panels.
- **Full-hero fleet motion:** Expanded the GSAP scene across the complete hero with six moving car/truck markers, full-width route traces, and distributed signal points instead of concentrating the animation on one side.
- **Hero image removal:** Removed the homepage hero photography and kept the animated tracking layer on a clean OneGPS navy background.
- **Animated fleet hero:** Added a self-contained GPS tracking animation layer with pulsing vehicle markers, route lines, and a live fleet status chip over the subject-specific hero image. Includes reduced-motion support.
- **Homepage hero imagery:** Replaced the generic hero background with a fleet-tracking scene showing live vehicle markers and telemetry dashboards, making the first viewport immediately relevant to OneGPS.
- **Services directory completeness:** Added Driver Behavior and Vehicle Leasing image cards to the Services overview so every service route is represented on the page.
- **Smart Farming industry listing:** Added Smart Farming as a named industry card on the Industries overview so the dedicated farming solution is visible alongside the other sectors.
- **Industries navigation:** Replaced the Industries dropdown with a direct `/industries` overview-page link, keeping detailed industry choices on the page for richer descriptions and visual browsing.
- **Services navigation:** Replaced the long Services hover menu with a direct `/services` page link. The Services page remains the visual service directory with image cards, descriptions, and dedicated detail links.
- **Mobile home validation:** Checked the homepage at a 390px viewport; the fixed navbar, hero, proof strip, and stacked Solutions cards fit without horizontal overflow.
- **Solutions section UI:** Reframed the home-page solutions area with a stronger heading, platform context, icon-led cards, clearer service links, consistent card heights, and responsive two-column/mobile layouts.
- **Home page UI refresh:** Reworked the hero hierarchy and calls to action, added a responsive platform proof strip, and refined home-page card spacing and responsive layout for clearer scanning.
- **API navigation:** API pages now use the main OneGPS site navbar, with a compact mobile API-navigation toggle retained for endpoint browsing.
- **7.10 guide only:** The User Guide now publishes 574 pages from version 7.10, with a static version label. The duplicate legacy API branch is removed because the API reference is now a separate v2/v3 portal. Removed-version URLs redirect to the matching 7.10 page when available or to its overview; future guide imports support only 7.10.
- **Docs white-label hardening:** The docs importer now unwraps external HTTP(S) links, neutralizes source-vendor hostnames and identifiers in visible docs text, and regenerates the 574-page guide without outbound documentation links.
- **Navbar and footer:** A *User Guide* entry was added to the existing *Resources* dropdown and *Company* column — no new navigation pattern was introduced.
- **Analytics Routing Hook:** Added a global `router.afterEach` hook in `src/router/index.js` to manually dispatch Google Analytics pageview events on route navigation, ensuring accurate tracking across the SPA.
- **Scroll Reveal Animations:** Created a global custom Vue directive (`v-reveal`) in `src/main.js` and CSS classes in `src/style.css` to add smooth scroll-triggered fade-in and slide-up animations across multiple sections.
- **Per-Route Meta Descriptions:** Every route in `src/router/index.js` now carries a `meta.description`, and a shared `setMeta()` helper in the `router.afterEach` hook re-applies `<meta name="description">`, `og:title` and `og:description` on each client-side navigation (an SPA navigation does not reload `index.html`). `index.html` gained the default `description` and Open Graph tags for crawlers and link previews. Guide pages additionally set `document.title` and the meta description from the imported page.
- **Contact Form Delivery:** `src/components/ContactForm.vue` now POSTs the request as JSON to the endpoint configured through the new `VITE_CONTACT_ENDPOINT` environment variable (documented in `README.md`), with a submitting state, email-format validation and clickable `mailto:` fallback when delivery fails.
- **UI & Aesthetics Refinements:**
  - Upgraded `.feature-card` and `.solution-card` components with premium glassmorphism (`backdrop-filter: blur(12px)`) and subtle glowing borders.
  - Redesigned primary buttons (`.btn-primary`) with modern gold gradients and dynamic hover glow effects.
  - Added a `.gradient-text` utility class and applied it to the Hero section heading.
- **Content Optimization:** Refined the copy in `Home.vue`, `Solutions.vue`, and `Industries.vue`. Integrated more advanced, professional telematics vocabulary (e.g., CAN bus integration, capacitive fuel sensors, OBD-II diagnostics) to better reflect a top-tier GPS tracking and IoT solutions provider.
- **Contact Form Honesty:** The form used to switch to a "request captured" success state without sending anything. It now only reports success after an accepted HTTP response; otherwise it explains the failure and offers the email fallback. The `:disabled` state of `.btn-primary` and link styling inside `.form-error` were added to `src/style.css` to support this.

### Fixed
- **Source branding in guide screenshots:** The guide screenshots showed the source vendor's logo, product name and Russian sample data. 980 of 3 082 screenshots were edited: 432 logos redrawn, 142 product-name occurrences replaced, 3 138 Russian words pixelated. 77 English words that OCR misread as Russian were detected and left untouched.
- **Residual source hostname in generated docs:** Added an importer rule for embedded `gps.naviafri.com` references inside code examples, regenerated the 7.10 output, and verified the public API/docs data contains no source-brand or placeholder tokens.
- **In-article docs navigation:** Preserved linked headings, link-only paragraphs and references next to bullet markers. Section targets are resolved before list regrouping, and an outdated timetable report reference now points to its existing page. All 688 retained guide cross-references are local, with page/heading targets checked across the full guide; the API handoff uses the internal `/docs/api/v2` portal route.
- **Docs external link leakage:** Removed generated outbound HTTP(S) links and source-vendor host references from the white-labeled User Guide, and added automated checks so they cannot return unnoticed.
- **Non-functional Contact Form:** Submitting `ContactForm.vue` (used by `/contact` and `/book-a-demo`) previously showed a fake success message and never sent the enquiry — a silent lead loss. See the delivery changes above.
- **HTML Layout Bugs:** Removed duplicated, improperly nested `.feature-card` and `.benefit-card` `<div>` tags in `src/views/Home.vue` and `src/views/Services/FleetManagement.vue` that were causing layout inconsistencies.
- **Hero Background Missing in Production:** The home page hero background (`Leverage-1.webp`) was referenced as a raw relative path string inside `Hero.vue`, so Vite never emitted the file and the image 404'd in the built site. It is now a static asset import, which Vite fingerprints and rewrites for the production bundle.
- **Broken Partner Logo Fallback:** The `@error` fallback on the industrial partner logo in `Home.vue` pointed at another raw relative asset path, which could never resolve once bundled. The fallback now uses an imported asset, so it works in both dev and production.
- **Corrupted `README.md` (Git saw it as binary):** The file ended with a UTF-16LE fragment (`# dekagps`) and NUL bytes — an accidental PowerShell redirection artifact — which made Git classify the whole README as binary and hide it from diffs and review. The stray bytes were removed byte-precisely, so the README is valid UTF-8 and diffs as text again.

### Removed
- **Archived documentation:** Removed guide versions 7.9, 7.8 and 7.7, their content/navigation/search modules and cached source pages, the historical release-note branch and duplicate API branch in 7.10, and the archive version controls. Removed 1 593 unreferenced images; 3 082 referenced guide screenshots remain (~72.5 MB).

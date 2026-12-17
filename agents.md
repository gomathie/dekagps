# Agent Guidelines & Project Instructions - OneGPS

## Critical Requirement: Google Tag (gtag.js)

Whenever creating any new HTML page, HTML entrypoint, or template for this website, **you MUST copy and paste the Google tag in the code of every page, immediately after the opening `<head>` element.**

### Rules:
1. **Placement**: Immediately after the `<head>` tag (before any other head tags or meta tags).
2. **No Duplicates**: Do NOT add more than one Google tag to each page.
3. **Exact Tag Snippet**:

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

---

## Project Overview & Tech Stack
- **Project**: OneGPS (Modern, premium GPS tracking and telematics solutions)
- **Tech Stack**: Vite + Vue 3 + Vue Router + CSS
- **Entry HTML**: [`index.html`](file:///c:/Users/gomat/Downloads/DEV%20PROJECTS/onegps/index.html)
- **Styling**: Vanilla CSS with curated color palette, dark mode aesthetics, and glassmorphism.

## Page & Component Creation Guidelines
- If creating a standalone HTML page (e.g. landing page, legal page, error page, or secondary Vite HTML page), ensure the Google tag snippet above is included immediately below the `<head>` tag.
- For Vue views and components, build under `src/views/` and `src/components/`, and register any new routes in [`src/router/index.js`](file:///c:/Users/gomat/Downloads/DEV%20PROJECTS/onegps/src/router/index.js).
- Ensure all interactive elements and pages adhere to the responsive design and premium visual standards established in the project.

---

## Agent Changelog & Documentation Requirement

**CRITICAL RULE FOR ALL AGENTS:** 
Whenever an agent completes a significant task, feature, or refactor in this project, they **MUST** document their changes in this section of `agents.md`. State clearly what was changed, which files were impacted, and the reasoning behind it. This maintains project continuity.

### Recent Changes Log

**Date:** 2026-10-04
**Agent Action:** Vue 3 SPA Finalization, UI Refinement, and Content Overhaul
**Changes Made:**
1. **Analytics Routing Fix:** The Google Analytics tag (`gtag.js`) is correctly placed in `index.html`. Since the project is an SPA, I updated `src/router/index.js` with a `router.afterEach` hook to manually send Google Analytics pageview events on route change. This guarantees accurate page tracking as users navigate without triggering a hard reload.
2. **UI & Aesthetics Refinement:** 
   - Added a global Vue directive (`v-reveal`) in `src/main.js` and CSS classes in `src/style.css` to introduce smooth scroll-triggered fade-in animations across all pages.
   - Enhanced `feature-card`, `solution-card`, and `btn-primary` in `style.css` with a premium glassmorphism aesthetic (`backdrop-filter: blur(12px)`) and modern gradients.
3. **Content Research & Optimization:** 
   - Refined the copy in `Home.vue`, `Solutions.vue`, and `Industries.vue` to sound more professional and technical (utilizing industry terms like *CAN bus, capacitive fuel sensors, IoT environments, OBD-II*), accurately reflecting a top-tier GPS telematics provider.
   - Internal service pages like `FleetManagement.vue` were verified to be extremely accurate and highly technical.
4. **HTML Cleanup:** Fixed duplicate nested `.feature-card` and `.benefit-card` `<div>` tags in `Home.vue` and `FleetManagement.vue` that were causing potential layout and spacing anomalies.

---

**Date:** 2026-10-04 (Session 2)
**Agent Action:** Favicon Rebrand, Changelog Setup, HTML Bug Fix, and Full Session Documentation

---

### 1. Favicon Update

**What was asked:** Update the favicon.

**What was done:**
- Replaced the existing `public/favicon.svg` (a generic purple lightning bolt, unrelated to the brand) with a custom-designed, brand-aligned SVG favicon.
- The new favicon uses:
  - **Dark navy background** (`#00172D`) — the primary brand background color
  - **Gold GPS location pin** (`#E6AC03`) — a teardrop/pin shape representing GPS tracking
  - **Hollow center ring + gold inner dot** — conveying precision location/tracking
- Additionally updated `index.html` with supplementary meta tags for cross-browser favicon support:
  - `<link rel="mask-icon">` with `color="#E6AC03"` — for Safari pinned tab tinting
  - `<meta name="theme-color" content="#00172D">` — tints the Chrome/Android browser toolbar to match the brand
  - `<meta name="msapplication-TileColor" content="#00172D">` — colors the Windows pinned tile for Edge/IE

**Files changed:**
- `public/favicon.svg` — full SVG rewrite
- `index.html` — added mask-icon, theme-color, and msapplication-TileColor meta tags

**Why:**
The original favicon was the Vite default (purple lightning bolt) and had zero connection to OneGPS's brand identity. A browser tab favicon is a critical micro-branding touchpoint — the first thing users see when they have the site open in a tab. Replacing it with a branded GPS pin in gold/navy ensures visual consistency with the site's color system. The extra meta tags improve the experience on Safari, Chrome Android, and Windows, where a bare SVG link tag is insufficient for full browser integration.

**Method:**
- Read the existing `public/favicon.svg` to understand its current structure
- Designed a new minimal SVG from scratch using brand CSS variables as hex values
- Used SVG `<rect>`, `<path>` (teardrop), `<circle>` primitives — no dependencies
- Overwrote `favicon.svg` in-place so the existing `<link rel="icon">` in `index.html` required no path change

---

### 2. CHANGELOG.md Creation

**What was asked:** Create a changelog markdown file for recording changes.

**What was done:**
- Created `CHANGELOG.md` at the project root following the [Keep a Changelog](https://keepachangelog.com) format, compatible with Semantic Versioning.
- Populated it with an `[Unreleased]` section documenting all changes from the current session under `Added`, `Changed`, and `Fixed` categories.

**Files changed:**
- `CHANGELOG.md` — new file created at project root

**Why:**
A `CHANGELOG.md` provides a human-readable history of the project that is separate from Git commit messages. It is especially important in team/multi-agent workflows where multiple contributors need to quickly understand what changed between versions without reading raw diffs.

**Method:**
- Used the standard Keep a Changelog format (industry standard)
- Wrote the initial entry retroactively covering all changes made in the session

---

### 3. agents.md Documentation Requirement (This Session)

**What was asked:** Document all changes to `agents.md` and instruct all future agents to do the same.

**What was done:**
- Updated `agents.md` to include a `## Agent Changelog & Documentation Requirement` section
- Added a **CRITICAL RULE** directive instructing all future agents to log their changes here, including: what was changed, which files were impacted, the method used, and the reasoning
- Populated the log with entries for all work done in Sessions 1 and 2

**Files changed:**
- `agents.md` — appended changelog section with all entries

**Why:**
In a multi-agent / multi-session workflow, context is easily lost between sessions. Without a persistent change log inside the project repo itself, a new agent starting fresh has no way to know what design decisions were made, what bugs were fixed, or what patterns were established. Embedding this in `agents.md` (which is already a project-level agent instruction file) ensures it is always discoverable by any future agent reading its instructions.

---

**Date:** 2026-10-04 (Session 3)

**Agent Action:** Production-build audit — fixed the hero background image that disappeared after `vite build`, and repaired a dead `@error` asset fallback.

**What was done:**

1. **Hero background not shipped to production (`src/components/Hero.vue`).**
   - The component stored the background image as a raw *string* in `<script setup>` (`const bgImage = '../../images/Leverage-1.webp'`) and used it through a CSS-in-JS binding (`:style="{ backgroundImage: url(...) }"`).
   - Vite only rewrites *asset imports*, so no image was emitted for the hero: it worked in `npm run dev` (project root is served statically, so the relative path resolved) and silently 404'd in the built bundle.
   - Replaced the string with a real static import (`import bgImage from '../../images/Leverage-1.webp'`) and intentionally kept the existing `:style` binding.
2. **Dead `@error` fallback on the home page (`src/views/Home.vue`).**
   - The industrial partner logo had `@error="(e) => e.target.src='../../images/industrial-logo_logo2.webp'"`.
   - That fallback is *runtime* code: the relative string is never processed by Vite, so if the primary asset ever failed to load, the fallback would fail in exactly the same way (and it also tripped over Vue's `transformAssetUrls`, which rewrote the literal inside the handler into a bare module specifier).
   - Imported the fallback asset (`industrialLogoFallback`) and pointed the handler at that binding; also removed the two stale “build these sections inline for now” comments from the script block.
3. **Audit of every other asset reference.** Verified that all remaining image references are either Vue template `src`/`url()` attributes (processed by Vite) or static `new URL('../../images/…', import.meta.url).href` calls with string literals (also processed). No other dev-only paths were found.

**Files changed:**
- `src/components/Hero.vue` — asset import instead of raw path string
- `src/views/Home.vue` — working `@error` fallback + import, stale comments removed
- `CHANGELOG.md` — entries under `Fixed`/`Changed`

**Why:**
The hero image is the first visual the visitor sees on the landing page; it rendered in development and was missing in every production build, which is the single most damaging class of bug for a marketing site. The `@error` fallback was a latent bug of the same origin (an asset path sitting in JavaScript instead of in an import), so it was corrected in the same pass rather than left to fail later.

**Method:**
- Traced the hero from `Home.vue` → `Hero.vue` → the string binding, and compared against sibling components, which already use `import x from '../../images/…'` (the established project pattern).
- Confirmed the root cause by running `npm run build` and inspecting `dist/assets`, where `Leverage-1*.webp` was absent while every other image was emitted.
- Applied the same pattern to the `@error` fallback, keeping the behaviour (fall back to a second logo) but making the fallback path build-safe.

**Verification:**
- `npm run build` → `✓ built in 1.72s`, no warnings or errors.
- `dist/assets/Leverage-1-B8X9433S.webp` now exists and the hashed URL is referenced from the built entry chunk.
- A regex sweep of `dist/assets/index-*.js` for `../../images` returns no matches, i.e. no un-processed asset paths remain in the production bundle.

---

**Date:** 2026-10-04 (Session 4)

**Agent Action:** Added per-route meta descriptions (SEO/social), fixed the `<meta name="description">`-never-updates SPA problem, and made the contact/demo form actually deliver submissions instead of faking a success state.

**What was done:**

1. **Per-route descriptions (`src/router/index.js`).** Every route now carries a `meta.description` alongside its existing `meta.title` (21 routes). The existing `router.afterEach` hook — which already handled `<title>` and the Analytics pageview — now also calls a new local `setMeta()` helper that writes `description`, `og:title` and `og:description` after each client-side navigation, and falls back to a shared `DEFAULT_DESCRIPTION` constant when a route has no description.
   - Root cause: Analytics was fixed for SPA navigation in an earlier session but metadata was not. A `createWebHistory` navigation never reloads the document, so whatever `index.html` shipped with (or whatever was set on the first route) stayed in `<head>` for the entire session.
   - `setMeta()` creates the tag if it is missing, so a future edit to `index.html` cannot silently break the feature.
2. **Static metadata defaults (`index.html`).** Added `description`, `og:type`, `og:site_name`, `og:title` and `og:description` immediately after the viewport tag, using the same text as the home route so the pre-JS crawler snapshot matches what the SPA renders. The Google tag remains untouched at the very top of `<head>` (single copy, unchanged).
3. **Contact form delivery (`src/components/ContactForm.vue`).** The component previously showed "Your request has been captured" after client-side validation only — no network request was ever made (the old comment even admitted this). It now:
   - POSTs `application/json` (`{ name, email, subject, message, page }`) to `import.meta.env.VITE_CONTACT_ENDPOINT`.
   - Reports success **only** after an `ok` HTTP response, and shows a `Sending…` disabled state while in flight.
   - On a missing endpoint or a failed/thrown request, logs the error and offers a `mailto:` fallback pre-filled from the form fields (link provided by a `computed`), matching the address already published on `/contact` and in the footer.
   - Adds email-format validation (the previous code only checked that the fields were non-empty) and resets the new error/submitting state in `reset()`.
   - Props, `defineExpose({ reset })` and the confirmation UI are unchanged, so `Contact.vue` and `BookADemo.vue` (the only consumers) needed no edits.
4. **Styles (`src/style.css`).** Added `.btn-primary:disabled` (busy state) and link styling inside `.form-error` for the fallback anchor, reusing the existing `--accent-gold` token.
5. **Configuration docs (`README.md`, `.gitignore`).** Documented `VITE_CONTACT_ENDPOINT` in a new README "Configuration" section (payload shape, JSON POST, Formspree example, warning that `VITE_` variables are public) and added `.env` / `.env.*` (with `!.env.example` negation) to `.gitignore`.

**Files changed:**
- `src/router/index.js` — `meta.description` for all routes, `DEFAULT_DESCRIPTION`, `setMeta()` helper, extended `afterEach`
- `index.html` — default description + Open Graph tags
- `src/components/ContactForm.vue` — real JSON submission, submitting/error/fallback states, email validation
- `src/style.css` — `.btn-primary:disabled`, `.form-error a`
- `README.md` — Configuration section
- `.gitignore` — ignore environment files
- `CHANGELOG.md` — entries under `Added`/`Changed`/`Fixed`

**Why:**
- The site is a marketing/SEO product, yet every route shared one description: search and social previews could not tell `/fuel-monitoring` from `/pricing`, and because `document.head` is never re-evaluated in an SPA, the first-visited page's metadata leaked into every other page of the session.
- The contact form was the project's most concrete violation of the "no fake implementations" rule: `/contact` and `/book-a-demo` are the two conversion pages, and both accepted leads, told the visitor they had been received, and dropped them. Making it work was the priority; the endpoint is configuration rather than hard-coded data, per the project's no-hard-coded-production-data rule, and an email fallback keeps the page usable until a backend is chosen.

**Method:**
- Traced the existing `afterEach` hook first (rather than adding a second metadata mechanism) and extended it, following the pattern already established for Analytics.
- Wrote descriptions from each view's own content and the existing FAQ/pricing copy so no capability was invented; kept them under ~160 characters.
- Reused the published contact address instead of introducing a new constant elsewhere.
- No new dependencies, and no changes to `main.js`, `vite.config.js` or `package.json`.

**Verification:**
- `npm run build` → `✓ built in 1.49s`, no errors or warnings; 128 modules transformed.
- Grepped for `ContactForm`/`formRef` consumers to confirm the shared component's props/exposed API stayed compatible.
- Confirmed `gtag.js` still appears exactly once in `index.html`.
- Out of scope but noted: the user still needs to set `VITE_CONTACT_ENDPOINT` (e.g. a Formspree form) for online delivery; until then the form shows the email fallback rather than a false success.

---

**Date:** 2026-10-04 (Session 5)

**Agent Action:** Repaired a corrupted `README.md` (UTF-16 fragment + NUL bytes made Git treat it as a binary file) and audited the repository for the same defect.

**What was done:**

1. **`README.md` no longer binary.** The file ended with 21 stray bytes: a UTF-16LE fragment (`# dekagps` plus a trailing `0A`) appended after the final newline. The NUL bytes made Git classify the whole file as binary, so every diff for it displayed as "Binary files differ" and the Markdown was hidden from normal review. The corrupted tail was removed byte-precisely at the last valid newline (index 2069); the legitimate UTF-8 content is otherwise untouched.
2. **Root cause identified.** PowerShell `>` / `>>` redirection writes UTF-16LE by default (as does `Out-File` / `Set-Content`), which is exactly the byte pattern found. The corrupt tail is the shell-encoded text `# dekagps` — a string that appears nowhere else in the repository, i.e. an accidental redirect artifact, not intentional content.
3. **Repository-wide scan.** Every tracked text file was checked for NUL bytes. The only text file affected was `README.md`; all other NUL hits are legitimate binary media (`images/**`, `references/*.pdf`, `src/assets/*`). No other file needed repair.
4. **Caution added for future agents:** do not write project text files through PowerShell redirection. Use the editor/file tools (or `Set-Content -Encoding utf8NoBOM`) so UTF-16 is never introduced into source files.

**Files changed:**
- `README.md` — removed the 21-byte UTF-16 `# dekagps` tail; file is now valid UTF-8 (2070 bytes, 0 NUL bytes)
- `agents.md` — this entry (and the redirection caution above)
- `CHANGELOG.md` — entry under `Fixed`

**Why:**
A corrupted `README.md` is the first file a contributor or reviewer opens, and Git refusing to diff it as text hides the entire project onboarding/configuration documentation from review. The corruption was already committed to `HEAD`, so it was silently present for anyone cloning the repo. Removing the stray bytes fixes the actual cause rather than masking the symptom with a `.gitattributes` `-diff`/`text` override.

**Method:**
- Compared the working tree against `HEAD` byte-for-byte and located the first NUL at offset 2071 (HEAD carried the identical corrupted tail).
- Verified the last valid byte was `0x0A` at index 2069 and the following byte `0x23` (`#`), then truncated to the first 2070 bytes so nothing legitimate was dropped.
- Re-read the file to confirm 0 NUL bytes and used `git diff --text` to confirm the only change is the removal of the corrupted tail.

**Verification:**
- `README.md` → 2070 bytes, 0 NUL bytes; reads as clean Markdown.
- `git diff --text -- README.md` shows only the two removed garbage lines and the blank line; no other lines changed.
- `npm run build` → `✓ built in 1.11s`, no errors (documentation-only change; the app bundle is unaffected).
- Tracked-text-file NUL sweep → only `README.md` matched, and it is now clean.
- Note: the corrected `README.md` sits in the working tree; committing it will also replace the corrupt blob currently in `HEAD`.

---

**Date:** 2026-10-06 (Docs work — Sessions 6–9 of the same effort)

**Agent Action:** Imported the reference product documentation into the site as a white-labeled, searchable User Guide at `/docs`, and committed the generator plus a verification tool.

**What was done:**

1. **Content pipeline (`tools/import-docs.mjs`, new).** Crawls the upstream Dr.Explain export (current guide + `/7.9/`, `/7.8/`, `/7.7/`), converts each page's body into a recursive, typed block tree (`h`, `p`, `list`, `table`, `img`, `quote`, `code`, `hr`), rewrites internal links to SPA routes, resolves previous/next from the navigation order, and writes generated ES modules:
   - `src/docs/versions.js`, `src/docs/pages.js`, `src/docs/content/<version>/chunk-*.js` (25 pages per chunk), `src/docs/nav/<version>.js`, `src/docs/search/<version>.js`.
   - Result: 2 413 pages / 99 chunks (7.10: 687, 7.9: 631, 7.8: 558, 7.7: 537).
   - Images are mirrored and resized through `tools/resize-images.ps1` (max width 900 px, JPEG q72) into `public/docs-assets/images/**`: 4 675 files, 108.8 MB, **0 unresolved references**; archives reuse mirrored files by source file name. HTML and staged images are cached under `node_modules/.cache/docs-import`, so a repeat import takes ~45 s with no downloads.
   - Flags: `--fresh`, `--no-images`, `--only=<slug>`, `--versions=7.9,7.8`, `--rename-assets`.
2. **White-label rule set.** Two passes (word rules for visible copy; token rules incl. `_pilot_` for slugs, file names and image names), followed by explicit source-vendor URL/identifier replacements. External HTTP(S) docs links are unwrapped so the visible text remains without sending users away from the OneGPS guide.
3. **Docs UI (SPA, no new dependency).**
   - `src/views/Docs.vue` (new) — route shell: hero with version selector, search, sticky sidebar, overview of sections/versions, article area, drawer navigation under 992 px, `document.title` + meta description from the imported page, manual deep-anchor scrolling.
   - `src/components/docs/DocsSidebar.vue` (new) — tree rendering of the flattened 687-entry navigation, expand/collapse only where needed, active page highlighted, branch auto-expanded, text filter that walks collapsed branches.
   - `src/components/docs/DocsSearch.vue` (new) — lazily loaded per-version index, ranked results (title-prefix > title > heading > body) with match context, `combobox` semantics, arrow/Enter/Escape keys, `/` shortcut, closes on outside click.
   - `src/components/docs/DocsArticle.vue` (new) — breadcrumbs, on-page heading list, block tree, previous/next pager, print button.
   - `src/components/docs/DocsBlocks.vue` / `DocsInline.vue` (new) — recursive renderers for block trees and inline runs (recursion via SFC self-reference).
   - `src/docs/registry.js` (new) — `import.meta.glob` lazy loading, `flattenNav`, `docsPath`, `hasPage`.
4. **Integration.** Three routes added to `src/router/index.js` (`/docs`, `/docs/:version`, `/docs/:version/:slug`) next to the existing resources routes, so the existing meta handling and Analytics hook apply. Links added to the navbar *Resources* dropdown and the footer *Company* column.
5. **Print support.** `@media print` rules appended to `src/style.css` (hide chrome/sidebar/pager/hero, black-on-white, keep figures and table rows off page boundaries) instead of the reference's separate print pages.
6. **Verification tooling.** `tools/check-docs.mjs` (new) + npm scripts `import:docs` and `check:docs`.
7. **Documentation.** `IMPLEMENTATION_PLAN.md` rewritten to the delivered state (steps, content model, decisions D1–D9, verification, follow-ups); README gained a *User Guide* section; CHANGELOG updated.

**Files changed:**
- `tools/import-docs.mjs` (new), `tools/check-docs.mjs` (new)
- `src/docs/**` (new: `registry.js`, `versions.js`, `pages.js`, `content/**`, `nav/**`, `search/**`)
- `src/components/docs/**` (new: `DocsSidebar.vue`, `DocsSearch.vue`, `DocsArticle.vue`, `DocsBlocks.vue`, `DocsInline.vue`)
- `src/views/Docs.vue` (new)
- `src/router/index.js`, `src/components/Navbar.vue`, `src/components/Footer.vue`, `src/style.css`, `package.json`
- `public/docs-assets/images/**` (4 675 mirrored images)
- `README.md`, `CHANGELOG.md`, `IMPLEMENTATION_PLAN.md`, `agents.md`

**Why:**
The reference guide is the product's real documentation and was only reachable on an external vendor site. Importing it makes `/docs` part of the SPA (site chrome, styling, analytics, SEO) with search and version history, instead of an iframe or an outbound link. The import is repeatable rather than hand-copied so content can be refreshed, and the verification tool exists because a 2 413-page generated corpus cannot be reviewed by hand.

**Method:**
- HTML parsed with the importer and cached to disk; images fetched through `https` with bounded concurrency, resized with the local PowerShell/GDI+ helper.
- Rendering uses the project's existing patterns: `import.meta.glob` for lazy modules, `container`/`btn-primary`/design tokens for styling, scoped CSS per component, `v-reveal`-era card aesthetics kept for the version cards.
- Self-referencing recursive components resolve through the explicit `name` set by `defineOptions` (verified in the built output as `resolveComponent("DocsBlocks", true)`).

**Verification:**
- `npm run build` → `✓ built in 14.02s`, 0 errors (only the expected >500 kB warning for the lazy search-index chunk).
- `npm run check:docs` → `✓ 2 413 pages checked, 20 pages SSR-rendered, 0 failures` — navigation/page map/search index agree in all four versions, sampled pages render titles/headings, all 4 522 unique image references exist on disk, every rendered internal link and heading anchor resolves.
- SSR render of the largest page (`top-panel`: 93 blocks, 36 images, 8 tables) produces 46 KB of correct markup, tables and image paths included.
- Brand audit of the generated output: no outbound HTTP(S) docs links and no source-vendor host references remain in `src/docs/**`.
- Not verified: real-browser responsive behaviour, focus order and the print stylesheet (code-reviewed only) — listed as follow-up 1 in the plan.

---

**Date:** 2026-10-07

**Agent Action:** Verified the docs implementation plan and hardened the white-label docs output so it no longer links back to external/source-vendor destinations.

**What was done:**
- Updated `tools/import-docs.mjs` so imported docs unwrap external HTTP(S) links, neutralize source-vendor hostnames and identifiers in visible text, and keep source documentation links as internal SPA docs links when the page exists.
- Fixed the importer table/quote image patching path that was exposed during regeneration.
- Regenerated all 2 413 docs pages with `npm.cmd run import:docs -- --no-images`; the run used cached HTML, made 0 network requests and reused all 4 675 mirrored images.
- Extended `tools/check-docs.mjs` so `npm run check:docs` now fails if generated docs contain outbound HTTP(S) hrefs or source-vendor host references.
- Updated `IMPLEMENTATION_PLAN.md` and `CHANGELOG.md` to describe the stricter white-label policy and remove a stale external changelog link.

**Files changed:**
- `tools/import-docs.mjs`
- `tools/check-docs.mjs`
- `src/docs/**`
- `IMPLEMENTATION_PLAN.md`
- `CHANGELOG.md`
- `agents.md`

**Why:**
The User Guide is white-labeled, so generated documentation must not send visitors back to the source vendor or expose source-vendor hostnames as links or visible service addresses.

**Method:**
The fix was made at the generator layer instead of hand-editing generated chunks. After updating the importer replacement/link policy, the generated docs were refreshed from cache and the verification tool was expanded to lock in the rule.

**Verification:**
- `npm.cmd run import:docs -- --no-images` → 2 413 pages regenerated, 0 network requests, 4 675 images reused.
- Custom audit of `src/docs/**` → 0 outbound HTTP(S) hrefs, 0 source-vendor host references.
- `npm.cmd run check:docs` → 2 413 pages checked, 20 pages SSR-rendered, 0 failures.
- `npm.cmd run build` → built successfully in 44.19s, with only the existing large docs/search chunk warnings.

---

**Date:** 2026-10-08

**Agent Action:** In progress. Thinking of how to replay all pilot logos on images in the doc. to continue......


**Date:** 2026-10-08

**Agent Action:** Finished restoring internal guide references and retained only documentation version 7.10.

**What was done:**
- Corrected conversion of references next to Dr.Explain bullet markers and standalone anchor elements. The converter retains linked headings and paragraphs made entirely of links.
- Resolved source section anchors against the original block positions before paragraph regrouping, preventing links from landing on later headings. Corrected the obsolete Round Trips report target to the existing timetable-adherence report page.
- Restricted the importer and generated metadata/page map to 7.10. Removed archive versions 7.9, 7.8 and 7.7, their content/navigation/search modules and cached HTML, and the historical release-note branch inside the current export. The current 7.10 release summary remains.
- Replaced archive selectors/cards with a 7.10 version label. Unsupported-version URLs redirect to the same page in 7.10 when available, otherwise to its overview.
- Removed 1 593 images unreferenced by retained content. The published guide now contains 682 pages, 28 chunks, 14 sections, 693 local article links and 3 082 screenshots (~72.5 MB).
- Extended docs verification to check every article reference, section target and image file, supported-version output, and rendered navigation examples.
- Updated the implementation plan, README and changelog to reflect the current guide.

**Files changed:**
- `tools/import-docs.mjs`, `tools/check-docs.mjs`
- `src/views/Docs.vue`
- `src/docs/pages.js`, `src/docs/versions.js`, `src/docs/content/**`, `src/docs/nav/**`, `src/docs/search/**`
- `public/docs-assets/images/**`
- `IMPLEMENTATION_PLAN.md`, `README.md`, `CHANGELOG.md`, `agents.md`

**Why:**
White-label documentation must preserve useful navigation locally. Only 7.10 was requested, so archived guides, historical navigation entries and unused assets were removed together.

**Method:**
Fixed the existing importer and reader, regenerated retained pages from the local HTML cache, and removed archive files and unused image files after checking their paths and references. Expanded the existing verification tool without adding dependencies. Used an isolated headless Chrome profile for desktop/mobile navigation checks.

**Verification:**
- Cached import regenerated 682 pages with 0 network requests.
- Source comparison found 693 in-article cross-references and 693 generated local links.
- `npm.cmd run check:docs` passed: 682 pages, 693 article links, 9 SSR-rendered pages; all referenced images and heading targets exist; no outbound HTTP(S) links or source-vendor host references.
- `npm.cmd run build` passed in 15.37s; existing search-index size and asset-copy timing warnings remain.
- Chrome at 1440x1000 and 390x844: overview, archive URL redirects, section jumps, linked headings, screenshot loading and mobile sidebar navigation passed, with no runtime exceptions or horizontal overflow in checked views.
- Local Vite preview: `http://127.0.0.1:5173/docs`.

---

**Date:** 2026-10-09

**Agent Action:** Replaced the duplicate API guide branch with a standalone OneGPS API portal.

**What was done:**
- Imported the reference API documentor datasets into `src/api/data/` and rebranded all endpoint URLs, descriptions and examples to OneGPS using `https://onegps.africa`.
- Added the reference portal layout under `/docs/api`, `/docs/api/v2` and `/docs/api/v3`: responsive API navbar, v2/v3 switcher, searchable category sidebar, scroll-spy active endpoint, parameter tables, request/response examples and copy controls.
- Kept the portal standalone from the marketing navbar/footer while providing direct links back to the OneGPS site and User Guide.
- Removed the duplicate API branch from the generated 7.10 User Guide. The guide now contains 574 pages across 13 sections; its retained API handoff uses the internal `/docs/api/v2` route.
- Added repeatable import and verification tools for the structured API datasets, including checks for source-brand text, server placeholders, non-OneGPS hosts, endpoint counts and required endpoint fields.

**Files changed:**
- `src/views/ApiDocs.vue`, `src/components/api/**`, `src/api/brand.js`, `src/api/data/**`
- `src/App.vue`, `src/router/index.js`, `src/components/docs/DocsInline.vue`
- `tools/import-api-reference.mjs`, `tools/check-api-reference.mjs`, `tools/import-docs.mjs`, `tools/check-docs.mjs`
- `package.json`, `package-lock.json`
- `src/docs/**`, `README.md`, `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `agents.md`

**Why:**
The standalone API documentor already contained the complete structured endpoint experience. Making it the sole API reference avoids maintaining duplicate prose and structured API implementations, while keeping the User Guide focused on product workflows.

**Method:**
Copied the reference component structure into API-scoped Vue components, adapted it to the OneGPS navy/gold theme and route architecture, imported the datasets through a transformation boundary, removed the old API navigation branch at the generator layer, and linked the one remaining guide reference to the internal API portal.

**Verification:**
- `npm.cmd run check:api` passes: 74 v2 endpoints and 96 v3 endpoints, all OneGPS-only addresses and no source-brand or placeholder text.
- `npm.cmd run check:docs` passes: 574 guide pages, 688 article links and 9 SSR-rendered pages.
- `npm.cmd run build` passes; only the existing large generated documentation chunk warning remains.
- Chrome desktop/mobile checks pass for v2/v3 counts, category search, code tabs, copy controls, standalone chrome, mobile drawer and zero horizontal overflow.

---

**Date:** 2026-10-09
**Agent Action:** Removed the final embedded source hostname from generated guide content.
**What was done:** Updated the documentation importer to rewrite `gps.naviafri.com` when it appears inside embedded code/CSS examples, regenerated the 7.10 guide, and confirmed the public API and guide modules contain no `naviafri`, `pilot`, or `<server_address>` tokens.
**Files changed:** `tools/import-docs.mjs`, `src/docs/content/7.10/chunk-020.js`, `src/docs/search/7.10.js`, `CHANGELOG.md`, `agents.md`.
**Why:** White-labeling must cover code examples and search indexes as well as ordinary page copy, so users never encounter the previous client hostname.
**Method:** Added the replacement at the importer layer, regenerated from cached source HTML with no network requests, then ran the docs/API validators and a generated-module token audit.

**Date:** 2026-10-09
**Agent Action:** Unified API pages with the main site navigation.
**What was done:** API routes now render the existing OneGPS `Navbar` from the application shell. The duplicate API header was removed, API content is offset below the fixed site navbar, and a small mobile API-navigation toggle keeps the endpoint sidebar accessible.
**Files changed:** `src/App.vue`, `src/views/ApiDocs.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The API reference should feel like part of the OneGPS website and provide the same primary navigation as every other page.
**Method:** Reused the existing shell navbar, preserved the API sidebar and overlay behavior, and added responsive spacing/control only where the API layout needs it.

**Date:** 2026-10-09
**Agent Action:** Refined the OneGPS home page user experience.
**What was done:** Reworked the hero copy and hierarchy, replaced the boxed hero treatment with a more open layout, added primary and secondary calls to action, introduced a responsive proof strip, and improved solution/benefit card rhythm and mobile layout.
**Files changed:** `src/components/Hero.vue`, `src/views/Home.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The home page is the primary entry point and needed a clearer first viewport, stronger conversion path, and more varied visual pacing while preserving the existing OneGPS palette and assets.
**Method:** Extended the existing Hero and Home components in place, reused current routes/assets/design tokens, and verified the production bundle with `npm run build`.

**Date:** 2026-10-09
**Agent Action:** Refined the home-page Solutions section.
**What was done:** Added a stronger section introduction, Lucide icons, numbered solution cards, clearer action labels, improved card hierarchy, and responsive layouts for tablet and mobile widths.
**Files changed:** `src/components/Solutions.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The solutions grid needed more visual distinction and clearer scanning/action cues as the next major section after the homepage hero.
**Method:** Reworked the existing component in place, reused the current service routes and design tokens, and verified the production build.

**Date:** 2026-10-09
**Agent Action:** Validated the homepage mobile layout.
**What was done:** Tested the homepage at 390x844 through the local Chrome debugging session, checking document width, navbar bounds, hero bounds, Solutions grid bounds, and card stacking.
**Files changed:** `CHANGELOG.md`, `agents.md`.
**Why:** The homepage UI changes needed a real narrow-viewport check to catch overflow or broken wrapping.
**Method:** Used Chrome CDP device metrics and DOM geometry; confirmed viewport width remained 390px and all homepage regions stayed within it.

**Date:** 2026-10-09
**Agent Action:** Simplified Services navigation around the Services overview page.
**What was done:** Removed the long Services dropdown from the main navbar and made Services a direct route link to `/services`, where the existing image-led service cards and descriptions provide the full directory.
**Files changed:** `src/components/Navbar.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** A long hover menu was difficult to scan, especially on mobile. The visual Services page is a better place to compare offerings and choose a detail page.
**Method:** Reused the existing Services route and cards, changing only the navbar ownership of the links.

**Date:** 2026-10-09
**Agent Action:** Simplified Industries navigation around the overview page.
**What was done:** Removed the Industries dropdown from the main navbar and made Industries a direct route link to `/industries`, leaving detailed industry navigation to the overview page.
**Files changed:** `src/components/Navbar.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** Industries now follows the same clean navigation model as Services and avoids small, hard-to-scan dropdown menus.
**Method:** Reused the existing Industries route and page content, changing only the navbar link structure.

**Date:** 2026-10-09
**Agent Action:** Added Smart Farming to the Industries overview.
**What was done:** Renamed the existing Agriculture card to Smart Farming and kept its farming-specific imagery and description visible in the industry directory.
**Files changed:** `src/views/Industries.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** Smart Farming already has a dedicated route and page but was not represented in the Industries overview after the navbar dropdown was removed.
**Method:** Reused the existing agriculture image/card and updated its visible label without adding duplicate navigation.

**Date:** 2026-10-09
**Agent Action:** Completed the Services overview directory.
**What was done:** Audited the Services page against the service routes and added missing Driver Behavior and Vehicle Leasing image cards with descriptions and detail links.
**Files changed:** `src/views/Services.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** Removing the navbar dropdown made the Services overview the primary directory, so every available service needs to be discoverable there.
**Method:** Reused existing local image assets and service routes, extended the existing data-driven card array, and verified the production build.

**Date:** 2026-10-09
**Agent Action:** Replaced the homepage hero with subject-specific fleet imagery.
**What was done:** Updated `Hero.vue` to use the existing fleet-tracking image with vehicle markers and a telemetry dashboard as the production-safe Vite asset import.
**Files changed:** `src/components/Hero.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The homepage first viewport should communicate GPS tracking and fleet operations immediately rather than relying on a generic technology image.
**Method:** Reviewed local image candidates, selected the clearest fleet-tracking asset, and preserved the existing overlay and responsive hero behavior.

**Date:** 2026-10-09
**Agent Action:** Added a subject-specific animated hero treatment.
**What was done:** Added local CSS animation to the homepage hero with route lines, pulsing tracking markers, and a live fleet-view status chip layered over the fleet telemetry image. Added mobile positioning and `prefers-reduced-motion` handling.
**Files changed:** `src/components/Hero.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The hero should communicate GPS/fleet tracking through motion as well as imagery, without an external embed, third-party branding, or a network dependency.
**Method:** Used fleet-animation patterns found in current route-animation references, implemented the visual layer with existing CSS/design tokens, and verified the production build.

**Date:** 2026-10-09
**Agent Action:** Removed the homepage hero image.
**What was done:** Removed the hero image import, inline background binding, and image background styles. The hero now uses the OneGPS navy background while retaining the relevant animated route and tracking markers.
**Files changed:** `src/components/Hero.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The requested hero treatment should be image-free while preserving a clear visual connection to GPS fleet tracking.
**Method:** Removed the asset dependency at the component source and verified the production build.

**Date:** 2026-10-09
**Agent Action:** Upgraded the image-free hero to an advanced GSAP fleet animation.
**What was done:** Installed GSAP and added animated car/truck markers, route movement, signal pulses, telemetry bars, and an active-unit status card to `Hero.vue`.
**Files changed:** `src/components/Hero.vue`, `package.json`, `package-lock.json`, `CHANGELOG.md`, `agents.md`.
**Why:** The requested hero needed richer subject-specific motion with visible fleet objects rather than simple CSS pulses alone.
**Method:** Used GSAP timelines/tweens scoped to the component, Lucide vehicle icons, responsive CSS positions, component cleanup on unmount, and a `prefers-reduced-motion` guard. Verified with the production build.

**Date:** 2026-10-09
**Agent Action:** Expanded the GSAP fleet animation across the full hero.
**What was done:** Added three more animated vehicle markers, widened route traces across the viewport, redistributed tracking signals, and added responsive positions for the full-hero scene.
**Files changed:** `src/components/Hero.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The previous animation was visually concentrated on the right side; the requested experience needed motion across the entire hero surface.
**Method:** Extended the existing GSAP context/tweens and reused the Lucide car/truck icons without introducing another animation dependency. Verified the production build.

**Date:** 2026-10-09
**Agent Action:** Reworked the hero animation into a realistic fleet operations scene.
**What was done:** Added a layered map surface, road corridors, district labels, fleet status panel, route corridors, telemetry card, and distributed car/truck markers to the GSAP hero scene.
**Files changed:** `src/components/Hero.vue`, `CHANGELOG.md`, `agents.md`.
**Why:** The prior motion was too minimal and abstract. A map-oriented operations view better represents real GPS fleet monitoring.
**Method:** Built the scene from local CSS layers and GSAP motion using the existing Lucide vehicle icons, with responsive positioning and reduced-motion support. Verified the production build.

**Date:** 2026-12-16

**Agent Action:** White-labeled the User Guide screenshots (logos, source product name, Russian text).

**What was done:**
- Added `tools/rebrand-images.mjs` (`npm run rebrand:docs-images`). It scans every screenshot in `public/docs-assets/images`, finds the source logo by template matching and the source product name and Russian text by OCR (tesseract.js, English + Russian), and edits the files in place. Git is the backup.
- Added `tools/rebrand-images.ps1` (GDI+, same pattern as `resize-images.ps1`), which draws the edits. The logo is redrawn as the site-header logo (gold badge, "One" navy, "GPS" gold). The product name becomes OneGPS in matching case, keeping punctuation; "Pilot Team" becomes "OneGPS Team". A stacked logo pin above a replaced word becomes the gold badge. Confident Russian words are pixelated.
- Only confident matches are edited. Uncertain ones go to `node_modules/.cache/docs-rebrand/report.html` with before/after crops. Low-confidence Russian text is listed per screenshot as a retake list.
- Russian words are read again with an English-only OCR model before pixelating. If that reading is a word the guide's English text uses ("Раде" -> "Page"), the text is English and is kept. Russian readings of three letters or fewer need 85% confidence (instead of 60%), because short readings are often small English words or icons ("Add" -> "Аля").
- Moved the white-label rules from `tools/import-docs.mjs` to the new shared `tools/white-label.mjs`, so the importer and the screenshot tool use one rule set. Added rules: source-domain e-mail addresses become `support@onegps.africa`, `pilot.*` hosts become `onegps.africa`, and PilotBot/PilotTracker become OneGPSBot/OneGPS Tracker. The regenerated guide changes only `s@onegps.africa` to `support@onegps.africa`.
- Added `jimp` and `tesseract.js` as devDependencies (image decoding and OCR; no equivalent existed in the project, and Windows OCR could not read 5–8 px UI text).

**Files changed:**
- `tools/rebrand-images.mjs`, `tools/rebrand-images.ps1`, `tools/white-label.mjs` (new)
- `tools/import-docs.mjs`
- `src/docs/content/7.10/chunk-018.js`, `src/docs/search/7.10.js`
- `public/docs-assets/images/**` (980 screenshots edited)
- `package.json`, `package-lock.json`
- `README.md`, `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `agents.md`

**Why:**
OneGPS is a white-label product. The guide screenshots came from the source vendor's documentation and showed its logo, its product name and Russian sample data, which clients must not see.

**Method:**
- Logo: blue-blob candidates scored by normalised cross-correlation against an embedded template, plus word-mark darkness and pin-shape tests.
- Text: full-page OCR on an upscaled greyscale copy, cached per image hash. Uncertain product names are re-read from a close-up.
- Work is split over up to 10 child processes, because image processing in JavaScript is limited to one thread per process.
- Replacement text is sized from the measured ink of the original word. In prose, the rest of the line is shifted right to make room; table cells are never shifted.
- `state.json` stores each screenshot's hash, so re-runs skip screenshots that have not changed.

**Verification:**
- Full run: 3 082 screenshots scanned. Edited: 432 logos, 142 product-name occurrences, 3 138 Russian words, in 980 images. Listed for review: 15 logos, 19 product-name candidates (mostly OCR noise), and low-confidence Russian text in 1 398 screenshots (retake list). 77 English words misread as Russian were kept.
- Spot-checked the edited logos, names and Russian text on contact sheets of before/after crops.
- `npm run check:docs` passes (574 pages, 688 article links, 9 rendered pages); `npm run build` passes.
- After a fresh image import (`import:docs -- --fresh`), run `rebrand:docs-images` again; a normal import reuses the edited files.

**Date:** 2026-12-16

**Agent Action:** Made the User Guide easier to read and navigate.

**What was done:**
- Checked `/docs` and an article page in headless Chrome at 1440 px and on an emulated 390 px phone, then fixed what the check showed.
- Phone margins: `.docs-layout` set `padding: 3rem 0 6rem`, which removed the `.container` side padding, so article text touched the screen edges. It now sets only the top and bottom padding.
- Article pages use a compact hero with only search and tabs; the article has its own title and breadcrumb. On phones the version label is hidden there, because the breadcrumb already shows it. The article title moved up from about 820 px to 396 px on a phone.
- A leading heading that repeats the page title (most pages) is not rendered twice. The page `<h1>` takes over its id, so anchors and links keep working, and the "On this page" list leaves it out.
- The sidebar opens only the current page's branch, including that page's children, instead of all 13 top-level sections.
- The overview adds a numbered *Start here* list built from the guide's own Getting started section, says "1 page" instead of "1 pages", and spaces its intro text.
- The lightbox `<Teleport>` was inside the block loop, so it was declared once per block; it is now declared once per block list.
- The importer repairs English words typed with a stray Cyrillic letter: look-alike letters are mapped to Latin, and four keyboard-layout slips (кeport, кoutes, еypes, аine) are mapped to the intended words. 28 distinct words, 16 lines of generated output.
- `check:docs` now checks that every heading id in the rendered page exists, instead of only checking for a `docs-heading` element.

**Files changed:**
- `src/views/Docs.vue`, `src/components/docs/DocsArticle.vue`, `src/components/docs/DocsBlocks.vue`, `src/components/docs/DocsSidebar.vue`
- `tools/import-docs.mjs`, `tools/check-docs.mjs`
- `src/docs/content/7.10/**`, `src/docs/nav/7.10.js`, `src/docs/search/7.10.js` (regenerated)
- `CHANGELOG.md`, `agents.md`

**Why:**
On article pages the content started below a large repeated header, each title appeared twice, the sidebar listed about 70 open rows, and phone text had no margins. Mixed-script typos made common words unsearchable.

**Method:**
- Fixed the layout padding at its source.
- Made the header change and the duplicate-title handling in the reader, so the generated data and its anchors stay unchanged.
- Fixed the typos in the importer's text decoding (`decodeEntities`), which all visible text passes through, and regenerated from the cached HTML with 0 network requests.

**Verification:**
- `npm run check:docs` passes: 574 pages, 9 rendered pages, and every rendered heading id is present.
- `npm run build` passes.
- No generated module still contains a mixed-script word.
- Headless Chrome, desktop and emulated phone: no horizontal overflow (390 of 390 px), one lightbox opens and Escape closes it, and the moved title id renders.

**Date:** 2026-12-16

**Agent Action:** Redesigned the homepage for a cleaner, more professional look, with a realistic hero animation.

**What was done:**
- `Hero.vue`: replaced the abstract grid scene with an illustrative OneGPS fleet view.
  - Layout: an app window with a top bar, a unit list, and an SVG city map (blocks, parks, coastline, named Accra roads, a depot geofence).
  - Motion: vehicles follow the road paths with GSAP MotionPath (`autoRotate`, so they turn with the road). Through traffic fades in and out at the map edges instead of reversing. The selected unit's trail is drawn from the tween progress.
  - Live data: the unit card (speed, fuel, ignition, odometer) and the event feed update on timers.
  - Layout rules: the copy and the scene share a two-column grid that stacks below 1100 px; the unit list is hidden below 640 px; reduced motion places the vehicles statically.
  - The old floating cards, which overlapped the headline and buttons, are gone.
- `Home.vue`: added a stats band built only from figures the site already states, a two-column "Why partner" section with Lucide icon cards, a split installation CTA, and an About section with icon values. Inline styles were replaced by scoped classes; the new class names avoid the global `.feature-card`/`.benefit-item` rules.
- `Solutions.vue`: one column below 640 px.

**Files changed:**
- `src/components/Hero.vue`, `src/views/Home.vue`, `src/components/Solutions.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
- The hero's floating cards overlapped the headline and buttons.
- On phones the page was 463 px wide on a 390 px screen.
- The motion was abstract; the request was a clean, professional homepage with a realistic fleet animation.

**Method:**
- Reused the installed GSAP (MotionPathPlugin ships with it) and `@lucide/vue`; no new dependency.
- Checked the existing design tokens and the `v-reveal` directive before writing new styles.
- Dribbble was requested as inspiration, but it blocks automated fetches and headless browsers. The layout follows common fleet-SaaS patterns instead (copy beside a product view, stats band, icon cards).

**Verification:**
- `npm run build` passes.
- Headless Chrome with CDP device emulation at 1440 px and 390 px: no horizontal overflow (390 of 390 px), vehicles move along the roads, and the unit card and event feed update.
- With `prefers-reduced-motion: reduce`, the vehicles stay still on their roads and the trail is static.

**Date:** 2026-12-16

**Agent Action:** Fixed oversized-looking buttons and mobile layout across the site.

**What was done:**
- Seven views (Fleet Management, Fuel Monitoring, Driver Behavior, Tracking Solutions, IoT Smart Homes, Web Services, Smart Farming) define a scoped two-column `.service-hero` and `.layout-grid` with no phone rule, so on a 390 px screen the text was squeezed into a half column and the hero button wrapped to two lines (71 px tall). Each now stacks to one column in its 768 px media query.
- Removed the inline `margin-top/display` styles from the hero buttons; `style.css` now spaces a button that follows the hero subtitle.
- `.service-hero .hero-content` is centered: the global `.hero-content` max-width (600 px) left the Pricing and Industries headers off-center.
- Shared button rules: `justify-content: center`, 8 px radius for outline/secondary buttons (they were 2 px beside 8 px primary buttons), equal height for bordered large buttons. Pricing cards use `btn-outline` instead of a full-width underlined `btn-ghost`.
- Tap targets of at least 44 px on phones: menu toggle, docs print button, `.tab-btn`, API tab/copy/close buttons; the hero ghost link gets an invisible extended hit area.

**Files changed:**
- `src/style.css`, `src/components/Hero.vue`, `src/components/docs/DocsArticle.vue`, `src/components/api/ApiEndpoint.vue`, `src/components/api/ApiCodeBlock.vue`, `src/components/api/ApiSidebar.vue`
- `src/views/Pricing.vue`, `src/views/Industries.vue`, `src/views/Industries/SmartFarming.vue`, `src/views/Services/{DriverBehavior,FleetManagement,FuelMonitoring,IoTSmartHomes,TrackingSolutions,WebServices}.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
Buttons looked huge on phones because their containers never stacked; the buttons themselves were fine. Small tap targets and mismatched button shapes made the site feel unfinished.

**Method:**
Audited 24 routes in headless Chrome at 390 px and 1440 px (page width, button height, wrapped labels, tap size), traced each finding to its rule, and fixed it there. The service views each own a scoped copy of the hero layout, so the phone rule was added to each view rather than overridden globally (a global rule loses to scoped specificity).

**Verification:**
- Re-audit: no page wider than the screen at 390 or 1440 px; no wrapped button labels; no tap target under 40 px except the hero ghost link, whose extended hit area is 46 px. FAQ accordion rows are tall only because the questions wrap.
- Screenshots of /fleet-management (390 px) and /pricing (1440 px) checked.
- `npm run build` passes.

**Date:** 2026-12-16

**Agent Action:** Fixed the Book a Demo page and replaced its photo.

**What was done:**
- Downloaded a free photo from Unsplash (Brecht Denil, ID H54mZnQua8k, Unsplash License: commercial use, no attribution required) to `images/book-demo-in-car-telematics.webp` (1000 px, WebP, 121 KB). It is passed through ContactForm's existing `visual` slot, so the Contact page keeps its own image.
- Hero copy: the eyebrow repeated the h1 and the subtitle repeated the form heading. The eyebrow is now "Live product walkthrough", the subtitle describes the demo, and the form heading is "Request your demo".
- `.form-panel__body > p` never matched the form intro, which sits inside `<form>`; the selector is now `.form-panel__body h2 + p`.

**Files changed:**
- `src/views/BookADemo.vue`, `src/style.css`, `images/book-demo-in-car-telematics.webp` (new)
- `CHANGELOG.md`, `agents.md`

**Why:**
The old photo (a blank tablet on a desk) did not show tracking, and the page repeated the same line three times.

**Method:**
Compared free (non-Unsplash+) candidates from Unsplash's gps-tracking, fleet-management and asset-tracking results, previewed three, and chose the portrait shot of a live map and speed display because it fits the tall form panel. Imported it as a Vite asset so the build hashes it.

**Verification:**
- Screenshots at 1440 px and 390 px.
- `npm run build` passes and emits the hashed image.

**Date:** 2026-12-16

**Agent Action:** Reduced button size site-wide.

**What was done:**
- The shared button rule in `src/style.css` sets `line-height: 1.2`. Buttons inherited the body line height (1.6), which with 15 px padding made a 12 px label 49 px tall.
- Padding: `.btn-primary` 13px 22px; `.btn-secondary`/`.btn-outline` 11px 20px (the 2 px border makes up the difference). `.btn-large` is unchanged. Result: 40 px regular and 45 px large on desktop.
- Below 768 px, primary/secondary/outline buttons keep `min-height: 44px` for touch.

**Files changed:**
- `src/style.css`, `CHANGELOG.md`, `agents.md`

**Why:**
Buttons looked too big for their small uppercase labels.

**Method:**
Measured every button on /, /services and /pricing in headless Chrome, found no scoped overrides, and changed the one shared rule.

**Verification:**
- Measured 40 px / 45 px on desktop; computed min-height 44 px at 390 px.
- Homepage screenshot checked; `npm run build` passes.

**Date:** 2026-12-16

**Agent Action:** Checked every page at phone, tablet and desktop widths and fixed what was not clean.

**What was done:**
- Navbar (`Navbar.vue`, `style.css`): collapse breakpoint moved from 768 px to 1024 px; full-height menu panel with Contact/Book a Demo (`.nav-links__actions`), Escape to close, page scroll lock, `aria-expanded`/`aria-controls`. `.navbar.menu-open` removes `backdrop-filter` and its transition, because a backdrop-filter makes the navbar the containing block of the fixed panel. Plain menu-link styles now skip `[class*="btn-"]`.
- `CTA.vue` used its own IntersectionObserver animation; it now uses the shared `v-reveal` directive.
- `.stat-number` is `display: block` (number and label were inline); tighter `.stat-item` padding at tablet widths.
- `.metric-strip` columns `minmax(110px, 1fr)` so three metrics share one row.
- Stacked `.split`: `.split__media` always comes after the text.
- Six views redefined `.grid-3` as `auto-fit minmax(280-300px)`, which left 2+1 rows on tablets; the overrides were removed so the global `.grid-3` applies. `.workflow-steps` (4 items) is 4/2/1 columns; Fleet Management `.tech-grid` is 3/1. Pricing plans: one centred column below 1024 px.
- Images: Perfect Fit and Technical Support clip-art and the ContactForm default (blank tablet) replaced with existing project photos; Contact icons are Lucide icons (MapPin, Phone, Mail, LifeBuoy).

**Files changed:**
- `src/components/Navbar.vue`, `src/components/CTA.vue`, `src/components/ContactForm.vue`, `src/style.css`
- `src/views/Contact.vue`, `src/views/TechnicalSupport.vue`, `src/views/PerfectFit.vue`, `src/views/Pricing.vue`, `src/views/Industries/SmartFarming.vue`, `src/views/Services/{DriverBehavior,FleetManagement,FuelMonitoring,IoTSmartHomes,TrackingSolutions,WebServices}.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
The user asked for every page to look clean and professional on every screen size.

**Method:**
Automated audit (page width, button size and wrapping, tap targets) of 24 routes at 390, 820 and 1440 px, plus scaled full-page screenshots reviewed with the design-critique framework. Each finding was traced to its rule and fixed there.

**Verification:**
- Audit clean at all three widths, apart from expected tall FAQ rows.
- Menu panel covers the viewport immediately after scrolling; Escape and scroll lock checked.
- `npm run build` passes.

**Date:** 2026-12-16

**Agent Action:** Renamed the User Guide to Documentation, removed API Reference from the Resources menu, and added a way back from the API pages.

**What was done:**
- Visible label "User Guide" became "Documentation": `Navbar.vue`, `Footer.vue`, `Docs.vue` (h1, tab, breadcrumb via `sectionLabel`, search scope label, overview heading), `DocsArticle.vue` default, `DocsSidebar.vue` aria-label, route meta titles and descriptions in `src/router/index.js`.
- Removed the API Reference entry from the navbar Resources dropdown. The API stays linked from the Documentation tabs and the footer.
- `ApiContent.vue`: a "Back to documentation" link (Lucide ArrowLeft, 44 px tap height) above the API title, visible on desktop and phones.
- Route paths (`/docs`, `/docs/api`) are unchanged.

**Files changed:**
- `src/components/Navbar.vue`, `src/components/Footer.vue`, `src/views/Docs.vue`, `src/components/docs/DocsArticle.vue`, `src/components/docs/DocsSidebar.vue`, `src/components/api/ApiContent.vue`, `src/router/index.js`
- `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user. The API pages had no route back to the guide since the standalone API header was removed (`src/components/api/ApiNavbar.vue` is no longer imported anywhere).

**Method:**
Changed labels only, so URLs, bookmarks and the docs data stay valid. The back link sits in the API content header rather than the sidebar, so one link serves desktop and the phone layout.

**Verification:**
- `npm run check:docs` passes; `npm run build` passes.
- Headless Chrome: the dropdown lists Documentation, Blog, FAQ, Technical Support, Privacy Policy; the back link navigates from /docs/api/v3 to /docs (title "Documentation | OneGPS"); screenshots at 1440 px and 390 px.

**Date:** 2026-12-16

**Agent Action:** Made the Documentation pages easier to read and navigate.

**What was done:**
- Layout modelled on common documentation sites (page tree on the left, text column of about 760 px, "On this page" rail on the right). The rail appears at 1280 px and wider; below that it stays an inline box above the text, and below 992 px the page tree is the existing drawer.
- Sticky sidebar fixed at its source: `position: sticky` moved from the inner box to the grid item `.docs-aside`, which had the same height as its child, so it never stuck.
- `DocsArticle.vue`: scroll-spy (passive scroll listener, requestAnimationFrame) marks the current section in the rail with `aria-current="location"`.
- `DocsBlocks.vue`: body text 17 px / 1.75; H2 sections get a top rule. Layout tables from the source are classified: a one-row table with an empty icon cell renders as an `<aside class="docs-callout">` (about 215 tables); single-cell-per-row tables render as plain stacked blocks (about 60); others stay data tables. Image captions that are only a number ("1.") are hidden.
- `DocsSidebar.vue`: when the page changes, the sidebar box scrolls itself (not the page) so the current row is visible.

**Files changed:**
- `src/views/Docs.vue`, `src/components/docs/DocsArticle.vue`, `src/components/docs/DocsBlocks.vue`, `src/components/docs/DocsSidebar.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
The user found the documentation hard to read and navigate. Lines ran the full width, the sidebar scrolled away, there was no sense of position within long pages, and source notes looked like broken tables.

**Method:**
Researched documentation layout patterns (three-column docs layout, 60-75 character line length, sticky TOC with active state, drawer on phones). Changed only the reader; the generated docs data is unchanged, so anchors, links and search keep working.

**Verification:**
- `npm run check:docs` passes (574 pages, 688 article links, 9 rendered pages); `npm run build` passes.
- Headless Chrome on /docs/7.10/top-panel: 1440 px gives columns 760 px + 220 px, sidebar and rail stay sticky after scrolling, active entry follows the scroll; 1024 px and 820 px show the inline box with no overflow; 390 px screenshot checked.

**Date:** 2026-12-16

**Agent Action:** Converted the main site's JPEG images to WebP.

**What was done:**
- Converted the 12 JPEG files imported by site views and components to WebP with ffmpeg (libwebp, quality 80, scaled down only when wider than 1600 px), updated the 14 references, and deleted the JPEG originals after a repo-wide search found no other reference.
- Total 3.24 MB -> 0.79 MB. `images.webp` (308 px) is about 1 KB larger than its JPEG; kept for a single format.
- Out of scope: documentation screenshots in `public/docs-assets/images` (generated by the docs importer and edited by the rebrand tool).

**Files changed:**
- `images/*.webp` (12 new), 12 JPEG files removed from `images/`
- `src/components/ContactForm.vue`, `src/views/{Blog,Industries,PerfectFit,Services,TechnicalSupport,Telematics}.vue`, `src/views/Services/WebServices.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user. WebP is smaller at the same visual quality; the industry photos were 0.9-1 MB each.

**Method:**
Used the ffmpeg already installed on the machine (no new npm dependency). The images are Vite imports, so the build hashes the new files without other changes.

**Verification:**
- `npm run build` passes; `dist/assets` contains no JPEG files.
- Headless Chrome on the eight affected routes: every image loads, none broken.

**Date:** 2026-12-16

**Agent Action:** QA pass on Documentation navigation; fixed the seams at their source.

**What was done:**
- **One scroll owner.** The router's `scrollBehavior` and `Docs.vue` both scrolled (router to the top, then the view smooth-scrolled again), and the router scrolled before the page content existed, so Back/Forward positions were lost. New `src/docs/scroll.js`: for the Docs routes the router waits until `Docs.vue` calls `docsContentRendered(path)`, then applies the saved position, the #heading (honouring its CSS `scroll-margin-top`) or the top. New pages and Back/Forward use `behavior: 'instant'`, because `style.css` sets `scroll-behavior: smooth` on the document; same-page #heading links stay smooth. `router.beforeEach` resets the rendered marker.
- **No reload on #hash links.** `Docs.vue` watched `route.fullPath`, so an "On this page" link reloaded and re-rendered the article. It now watches `route.path`.
- **No Loading flash.** The current article stays until the next one is loaded; "Loading…" shows only when there is no page yet. A load counter stops a slow earlier load from replacing a newer page.
- **Search:** Enter on a result only emitted `navigate` and cleared the field; `DocsSearch.vue` now pushes the route (a mouse click follows the router-link as before).
- **Sidebar:** removed the inner scroll box (`max-height` + `overflow`) and the code that scrolled it. A ResizeObserver measures the aside; `top: min(6rem, 100vh - height - 1.5rem)` keeps it pinned when it fits and pins it by its bottom edge when it is taller. `DocsSidebar.vue` expanded branches cumulatively, contrary to its own comment; it now expands only the current page's path.
- **Phone drawer:** the toggle is sticky under the navbar; the drawer has a header with a 44 px close button (the toggle was underneath the overlay, so there was no visible way to close it); the page behind is scroll-locked like the site menu (Navbar.vue); focus moves to the close button on open and back to the toggle on close.

**Files changed:**
- `src/docs/scroll.js` (new), `src/router/index.js`
- `src/views/Docs.vue`, `src/components/docs/DocsSidebar.vue`, `src/components/docs/DocsSearch.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
The user reported the documentation still did not feel seamless and that the sidebar was confined in a box that scrolls inside.

**Method:**
A headless-Chrome QA script walked reader flows (overview card, pager Next from page bottom, Back, "On this page" links, in-article link and Back, sidebar link, keyboard search, phone drawer) and recorded per step: Loading flashes, article re-creation, a scroll timeline, sidebar state and console errors. Each finding was traced to its cause and fixed there; the walk was repeated after each fix.

**Verification:**
- QA walk at 1440x900 and 390x844: 0 Loading flashes and 0 article rebuilds after the first page; new pages open at the top with no animation; Back restores 973 px and 8516 px exactly; "On this page" lands headings 111-113 px from the top (under the navbar); keyboard search opens the result; no console errors.
- Phone drawer: toggle at 76 px while scrolled, close button focused on open, page locked, position kept after closing, focus back on the toggle.
- `npm run check:docs` and `npm run build` pass.

**Date:** 2026-12-16

**Agent Action:** Documentation: open pages at the article start, replace the side-stripe accent style site-wide, remove two guide pages.

**What was done:**
- **"Loads the whole again":** no reload happened (checked: same document, no Loading flash), but every page change jumped to scroll 0, above the search and tabs. `src/docs/scroll.js` now opens a page reached from another docs page at the start of the content area: `Docs.vue` passes `.docs-layout` to `docsContentRendered(path, anchor)`, and its CSS `scroll-margin-top: 4.5rem` sets the gap below the navbar. A reader still above that point keeps their place; arriving from another part of the site still starts at the top.
- **Side-stripe accent removed** (the user called it a generic style): docs sidebar active row (now a solid gold pill, navy text, gold focus outline), "On this page" rail line, docs callout (full border + round icon badge), docs quote and `.quote-card` (full border), Hero `.app-unit.is-selected` (full outline), `.highlight-box` in DriverBehavior, IoTSmartHomes and TrackingSolutions (full border). Removed the unused `.benefit-item` and `.section-divider-left` rules (no template uses them). The `.check-list` tick is drawn with borders but is not a stripe and was kept.
- **Removed pages:** `what-s-new-in-onegps-7-10` and `system-requirements-for-a-stand-alone-server` added to `EXCLUDED_BRANCHES` in `tools/import-docs.mjs`; regenerated from cache (0 network requests). Links to them elsewhere stay as plain text (existing importer behaviour). The mobile app's own "What's new" page (`what-s-new`) was kept.

**Files changed:**
- `src/docs/scroll.js`, `src/views/Docs.vue`
- `src/components/docs/DocsSidebar.vue`, `src/components/docs/DocsArticle.vue`, `src/components/docs/DocsBlocks.vue`, `src/components/Hero.vue`, `src/style.css`, `src/views/Services/{DriverBehavior,IoTSmartHomes,TrackingSolutions}.vue`
- `tools/import-docs.mjs`, `src/docs/**` (regenerated)
- `CHANGELOG.md`, `agents.md`

**Why:**
User feedback: page clicks looked like full reloads; the left-stripe active style looked generic; the two pages are not needed.

**Method:**
Frame captures 80 ms / 300 ms / 1 s after a sidebar click from mid-article; grep for `border-left` and inset box-shadow stripes across `src`; generator-level page exclusion.

**Verification:**
- Sidebar click from 1500 px and in-article link from 3788 px open the next page at 193 px; Next opens at 195 px; Back restores 965 px and 8518 px; no console errors.
- `npm run check:docs` passes (572 pages, 664 article links); `npm run build` passes.
- Screenshots of the sidebar, a docs note and the Telematics quote card checked.

**Date:** 2026-12-16

**Agent Action:** Documentation: removed pages for features OneGPS does not offer, removed the version from URLs, fixed oversized phone screenshots.

**What was done:**
- `EXCLUDED_BRANCHES` in `tools/import-docs.mjs` gained fuel-3, qr-code, rebranding, onegps-guarda, onegps-driver, onegps-tracker, telegram-bot, onegps-task-manager, ptm and garbage-collection-module.
- New `CONTENT_RULES` map (applied in `collectPage` after `groupBullets`) removes passages, list items, table rows or phrases inside kept pages (mobile-applications, configuration, modules-2, report builder pages, settings-5 and others). Every rule must match or the page fails, so source changes are noticed. The "On this page" list keeps only headings that remain.
- Kept on purpose: Telegram as a notification delivery channel, the RFID garbage collection tracking report, and the OneGPS Mobile "What's new" page.
- URLs: `docsPath(slug, anchor)` builds `/docs/:slug`; the router redirects `/docs/:version(\\d+\\.\\d+)/:slug?` to the unversioned URL with hash and query. The version label, version breadcrumb and version props were removed from Docs.vue, DocsArticle, DocsSidebar; DocsSearch and the loaders still take the version internally.
- Phone screenshots (`DocsBlocks.vue`): `.docs-figure__trigger` and its img were `width: 100%`, which stretched 253 px phone screens to the 760 px column. Images are now never wider than their natural size. Image blocks are rendered as figure groups; consecutive portrait screenshots (h > 1.3 w) form one group laid out as a wrapping row of 230 px figures. The lightbox is unchanged.

**Files changed:**
- `tools/import-docs.mjs`, `tools/check-docs.mjs`, `src/docs/**` (regenerated, 0 network requests)
- `src/router/index.js`, `src/docs/registry.js`, `src/views/Docs.vue`
- `src/components/docs/{DocsArticle,DocsSidebar,DocsSearch,DocsInline,DocsBlocks}.vue`
- `README.md`, `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `agents.md`

**Why:**
OneGPS is white-label and publishes only what it offers; the version number added nothing for readers; phone screenshots filled more than a screen each.

**Method:**
Generator-level exclusion and content rules, so future imports stay clean. Fixed the image sizing rule at its source rather than per page.

**Verification:**
- `npm run check:docs`: 521 pages, 613 article links, 8 rendered pages. `npm run build` passes.
- Sweep of generated content: no Guarda, Tracker app, Driver app, PTM, Task Manager or rebranding mentions.
- Headless Chrome: `/docs/7.10/top-panel#notifications` lands on `/docs/top-panel#notifications`; on /docs/how-to-add-an-object-2 phone screenshots render at 228 px; on /docs/how-to-use-the-map pairs sit side by side at 1440 px and wrap at 390 px with no horizontal overflow.

**Date:** 2026-12-16

**Agent Action:** Converted the Pricing page plans from USD to Ghana cedis.

**What was done:**
- Plan prices in `src/views/Pricing.vue` now show GHC 180 / 300 / 540 monthly and GHC 145 / 240 / 430 annually (was USD 15 / 25 / 45 and 12 / 20 / 36). Hardware prices were already in GHC.
- `.currency` gets a small right margin for the three-letter code. The /pricing meta description in `src/router/index.js` says "from GHC 180".

**Files changed:**
- `src/views/Pricing.vue`, `src/router/index.js`, `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user; the hardware section already used GHC, so the page mixed currencies.

**Method:**
Bank of Ghana interbank mid-rate of about GH¢11.90 per USD (15 Dec 2026), rounded to the nearest GHC 5-10; annual prices keep the 20% discount. Re-check the rate before future price changes; the cedi moves.

**Verification:**
- Headless Chrome at 1440 px and 390 px: prices on one line, no horizontal overflow. `npm run build` passes.

**Date:** 2026-12-16

**Agent Action:** Added three dashcams to the Pricing page hardware section.

**What was done:**
- Replaced the "AI Dual Dashcam, from GHC 1,200" card with three cards: 2-Channel Dashcam GHC 1,550, 3-Channel AI Dashcam GHC 1,950, 4-Channel AI Mobile DVR GHC 5,900, all one-time. Prices match a local market reference chosen by the user; GPS trackers were then set to from GHC 690 (was 450) and digital fuel sensors to from GHC 1,500 (was 850), as given by the user.
- The section now has two groups (`.hardware-group` h3 titles, card titles as h4): Tracking & sensors (`grid-2`) and Dashcams & video telematics (`grid-3`). The "one-time" label does not wrap.

**Files changed:**
- `src/views/Pricing.vue`, `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user, to list the dashcam range with set prices.

**Method:**
Reused the existing `.hardware-card`, `.price-text` and global grid classes; descriptions state camera count and use only, without model numbers.

**Verification:**
- Headless Chrome at 1440, 820 and 390 px: cards 3/3/1 per row for dashcams, no horizontal overflow. `npm run build` passes.

**Date:** 2026-12-17

**Agent Action:** Moved Technical Support under Contact and refined the Technical Support page.

**What was done:**
- Removed Technical Support (and earlier Privacy Policy) from the navbar Resources dropdown; both stay in the footer. The Contact page's Technical Support card now links to /technical-support (`.contact-link`, 44 px tap height). The page breadcrumb reads Home / Contact / Technical Support.
- Rewrote `src/views/TechnicalSupport.vue`: clearer hero, topic cards with Lucide icons (global `.card__icon`), a checklist of details to send with a request, channel cards with direct actions (wa.me, mailto, tel), and self-service links to /docs, /faq and /docs/api. Removed the unsourced "98% satisfaction" metric and "multilingual support" claim, and the repeated live-chat buttons.
- New photos in `images/` (Unsplash License, free commercial use): `technical-support-agent-call.webp` (n1yI8oExVns, Vitaly Gariev, 1200x675) and `technical-support-customer-call.webp` (0J47TNJn_rs, FOTOGRAFÍA EDITORIAL, 800x1198). The user asked for African settings; no free Unsplash photo showed an African agent with a headset, so these show African women on support calls at laptops.
- The old page images (`43a51143-...webp`, `african-american-dispatch-operator-...webp`) are no longer imported anywhere; the files were left in `images/`.

**Files changed:**
- `src/views/TechnicalSupport.vue`, `src/views/Contact.vue`, `src/components/Navbar.vue`, `images/technical-support-*.webp` (new), `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user: support belongs with Contact, the page needed refining, and photos should show African customer support.

**Method:**
Reused existing page classes (page-hero, card, card__icon, split, check-list, v-reveal) and Lucide icons; converted photos to WebP with ffmpeg.

**Verification:**
- Headless Chrome at 1440, 820 and 390 px: no horizontal overflow, both photos load, all 10 reveal elements appear on scroll, contact buttons 40 px (44 px on phones); /contact shows the support link; navbar has no Technical Support or Privacy Policy entry.
- `npm run build` passes.

**Date:** 2026-12-17

**Agent Action:** Moved the remaining legacy service/industry pages to the shared page layout.

**What was done:**
- Rewrote `FleetManagement.vue`, `FuelMonitoring.vue`, `DriverBehavior.vue`, `TrackingSolutions.vue`, `IoTSmartHomes.vue`, `WebServices.vue` and `Industries/SmartFarming.vue` on the shared classes (`page-hero`, `split`, `card` + `card__icon` with Lucide icons, `steps`, `check-list`, `metric-strip`, `quote-card`) and the shared `CTA` component with per-page props. Each page lost about 150 lines of private CSS and its hand-built CTA box. Copy was preserved; content lives in arrays in the script block.
- `Industries.vue`: hero and CTA moved to the shared components; its private `.learn-more` override was removed so the global one applies.
- `Telematics.vue`: the extra "Unlock" band merged into the CTA props; hero secondary button is See Pricing.
- `VehicleLeasing.vue`: LeaseControl renamed OneGPS Lease (looked like a source-vendor product name).
- `style.css`: `.check-list--2col` (two columns from 769 px), `.steps strong` (step title), gold colour for `.card__icon`, `.card .learn-more` spacing, `height: auto` on `.split__media img` (root cause of stretched images whenever an img had width/height attributes). Removed the now-unused `.stats-row`/`.stat-*` rules. `.service-hero` stays: Pricing still uses it.
- Images no longer imported were deleted afterwards with the other unused images (see the next entry).

**Files changed:**
- `src/views/Services/{FleetManagement,FuelMonitoring,DriverBehavior,TrackingSolutions,IoTSmartHomes,WebServices}.vue`, `src/views/Industries/SmartFarming.vue`, `src/views/Industries.vue`, `src/views/Telematics.vue`, `src/views/VehicleLeasing.vue`, `src/style.css`, `CHANGELOG.md`, `agents.md`

**Why:**
A site review against leading fleet SaaS sites (Samsara, Geotab, Verizon Connect, Teletrac Navman; Dribbble/Behance/Land-book block automated access) showed two page families: eight pages used an old centered hero with stock photos and one-sentence box grids, so the site felt like two websites. The user approved converting them.

**Method:**
Reused the layout of the newer pages (Telematics, Services, Contact) instead of creating new components. Product screenshots already in `images/` replace stock photos; the docs screenshots were rejected for marketing (sparse tables, annotation dots, some Russian text).

**Verification:**
- Headless Chrome on the 10 changed routes at 1440, 820 and 390 px: no horizontal overflow, no broken images, one h1 each; split images keep their aspect ratio.
- `npm run build` passes.
- Several product screenshots in `images/` show "© Gurtam", "Wialon Retranslator" or a "HITRACE" logo. The user decided (2026-12-17) to keep this branding: do not crop or edit it out of the marketing screenshots.

**Date:** 2026-12-17

**Agent Action:** Removed unsourced figures and unused images.

**What was done:**
- Removed performance claims with no source: Fleet Management metric strip (-25% / +30% / 99%), "99.9% uptime" on Tracking Solutions (now "Reliable connections"), and the Telematics quote ("cut fuel costs by 25%"); the Telematics benefits are now a two-column list. Kept product facts and offers (Premium 99.9% SLA, ±1% sensor calibration, 100,000+ record device memory, 20% annual discount) and company statements on the home page (15+ years, 24/7, 170 API endpoints counted from the API data).
- Deleted 166 of 216 files in `images/` (18.2 MB) that no file in `src` (excluding generated docs/API data), `index.html` or `public/*.html|json|xml` referenced. All were tracked in git, so `git checkout <commit> -- images/<file>` restores one. Tools only use `public/docs-assets/images`.

**Files changed:**
- `src/views/Services/FleetManagement.vue`, `src/views/Services/TrackingSolutions.vue`, `src/views/Telematics.vue`, `images/` (166 deleted), `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user. Figures without a source should not appear as claims; the images folder was mostly leftovers from the previous site.

**Method:**
One Node pass collected every image file name and searched the project text for each; dynamic image paths were ruled out by grep (all images are static imports or literal paths).

**Verification:**
- `npm run build` passes.
- Headless Chrome on 21 routes: 0 broken images.
- Support languages: the user confirmed English and French only (2026-12-17); the home page and Telematics were updated to match.
- Support hours: the user confirmed Mon–Sat, 8am–6pm (2026-12-17); the home page 24/7 support claims were changed. "24/7" elsewhere describes the platform (live tracking, sensors), not support, and was kept.

**Date:** 2026-12-17

**Agent Action:** Added a Video Telematics service page (benchmark: Verizon Connect dashcam page) and a shared FAQ accordion.

**What was done:**
- New `src/views/Services/VideoTelematics.vue` on the shared layout, following the Verizon Connect page structure. Sections: hero (Book a Demo / See Dashcam Prices), a video + GPS split, six problem cards, AI alerts (DMS and ADAS + GPS), six live/recorded video feature cards, three hardware cards with the Pricing prices, four setup steps, an eight-question FAQ and a CTA.
- Copy uses only capabilities documented in the 7.10 guide (Video and CMS modules, live streams with time limit, main/sub-stream, video history with slider and speed, mobile app controls, DMS/ADAS event recordings on the server, ADAS/DMS notifications and reports, Face ID on supported cameras, linking a video device to an object with a main tracker) and the existing Pricing hardware and installation statements. No retention periods or accuracy figures were invented.
- Route `/video-telematics` (alias `/services/video-telematics`) with meta title and description; card on `/services`, footer "What We Do" link, and a link under the Pricing dashcam cards.
- New `src/components/FaqAccordion.vue` (prop `items`: `{ q, a, list?, after? }`), extracted from `Faq.vue`, which now uses it. The accordion CSS was already global; the inline margin on `after` paragraphs was dropped because `.faq-answer ul + p` already sets it.
- Photo `images/video-telematics-dashcam-road.webp` (Unsplash zdQgdpzIGFM by leoon liang, Unsplash License; 1200x798, 25 KB). The existing `BP-1-768x576.png` was not used because its grey rounded-corner background clashes with the navy theme. A second candidate was rejected because its camera screen shows Chinese UI text.
- Also recorded here: Home `.stat strong` gets `white-space: nowrap` and 1.6rem on phones (from the support-hours change).

**Files changed:**
- `src/views/Services/VideoTelematics.vue` (new), `src/components/FaqAccordion.vue` (new), `images/video-telematics-dashcam-road.webp` (new)
- `src/views/Faq.vue`, `src/router/index.js`, `src/views/Services.vue`, `src/components/Footer.vue`, `src/views/Pricing.vue`, `src/views/Home.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user, with Verizon Connect as the preferred benchmark. Dashcams were already sold on the Pricing page but had no page explaining them.

**Method:**
Reused the shared page classes, `CTA`, Lucide icons and `v-reveal`. Extracted the existing FAQ accordion instead of writing a second one, so service pages can add FAQs with one component.

**Verification:**
- `npm run build` passes.
- Headless Chrome at 1440, 820 and 390 px: no horizontal overflow, no broken images, one h1, 8 FAQ items; /faq still renders 10 items with the first open.
- Full-page screenshots at 1440 and 390 px checked.

**Date:** 2026-12-17

**Agent Action:** Service-page FAQs, dashcam-view images for video telematics, and modernised buttons.

**What was done:**
- **FAQs:** `FaqAccordion` sections added before the CTA on Fleet Management (6), Fuel Monitoring (5), Tracking Solutions (7) and Driver Behavior (6). Answers use the 7.10 docs (fuel drain thresholds and return-line check, calibration tables, Eco Driving penalty points with violation address, history player, geofence alerts by e-mail/SMS/push, Android 10+/iOS 14+, supported tracker brands, Moto hours reports) and the Pricing page. Plan-dependent answers (history 30/90/365 days, geofence count, fuel, scoring, maintenance reminders, API, CAN bus, RFID/iButton, video) name the plan, so they cannot contradict Pricing.
- **Dashcam views:** new `src/components/DashcamView.vue` overlays a photo with the fields the platform shows on video (REC, channel, date/time, coordinates, km/h) plus optional AI event chip and detection boxes (percent coordinates). Used on `/video-telematics` (CH1 road in the intro split; a collision-risk road frame and a driver-identification cabin frame above the alert cards) and in a new "See what your drivers see" section on the home page linking to `/video-telematics` and `/pricing`. Times and coordinates in the frames are illustrative.
- A cabin photo that seemed to show phone use was checked full size: the object is sunglasses, so it was not used for a "phone use" label.
- **Buttons:** the shared rules in `src/style.css` were rewritten instead of adding overrides: sentence case, 0.9375rem (1rem large), pill radius (matches `.tab-btn`), solid gold primary with a hover ring, glass `.btn-secondary` (backdrop blur), 1px gold `.btn-outline` with a tint on hover, `:focus-visible` ring, `:active` scale, no hover jump. Heights stay 40 px / 47 px, 44 px minimum on phones. `.learn-more` now matches the former Solutions-card link style (its scoped copy was removed), "Learn More →" became "Learn more →". `.tab-btn` and the hero `.btn-ghost` lost uppercase. New token `--accent-gold-hover: #f2b915`.

**Files changed:**
- `src/components/DashcamView.vue` (new), `images/dashcam-road-trucks-ahead.webp`, `images/dashcam-road-open-highway.webp`, `images/dashcam-cabin-driver.webp` (new)
- `src/views/Services/{FleetManagement,FuelMonitoring,TrackingSolutions,DriverBehavior,VideoTelematics}.vue`, `src/views/Home.vue`, `src/views/Pricing.vue`, `src/views/Industries.vue`
- `src/style.css`, `src/components/Hero.vue`, `src/components/Solutions.vue`
- `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user: FAQs on the service pages for more content, dashcam-style imagery to promote video telematics, and modern buttons everywhere.

**Method:**
Reused `FaqAccordion`, `v-reveal` and the shared layout; one overlay component rather than edited image files, so labels stay text and the photos stay clean. Buttons fixed at the shared rule so every page and component changes together.

**Verification:**
- `npm run build` passes.
- Overflow/button audit of 23 routes at 390 and 820 px: all OK (no overflow, no wrapped button labels, tap targets ≥ 44 px on phones).
- Screenshots: Video Telematics frames and intro (1440 px), home video section (1440 and 390 px), Pricing cards and navbar buttons, Tracking Solutions FAQ.

**Date:** 2026-12-17

**Agent Action:** Home video wall and Solutions redesign, prices only on Pricing, Wialon/Navixy/Flespi in the docs About page.

**What was done:**
- **Home:** the stats band (the user said it was not needed) became a "See what your drivers see" video wall: a OneGPS Video "Live view" panel with four `DashcamView` screens from four vehicles (collision risk, driver identified, open road, interior). The separate single-frame video section further down was removed, since the wall replaces it. Unused icon imports and `.stats`/`.stat` CSS removed.
- **Solutions:** rewritten as a data array rendered as whole-card `router-link`s with an icon tile, category tag, white title, description and an "Explore" footer with a circular arrow; "View all services" link below. Canonical routes (`/fleet-management` etc.) instead of the `/services/...` aliases. The gold bar and 1.3px-tracked gold titles came from global `.solution-card` rules shared with the unused `Features.vue`; `.solution-card` was removed from those selectors (`.feature-card` kept).
- **Prices:** removed from every page except Pricing (Video Telematics cards, three FAQ answers, home button, /video-telematics meta). The /pricing meta description keeps its price.
- **Docs About page:** the importer's `CONTENT_RULES` gained `{ after, add }`, used on `concepts` to insert "The OneGPS engine runs on the Wialon, Navixy and Flespi telematics platforms." with external links (`DocsInline` already opens `external` links in a new tab with `rel="noopener noreferrer"`). `check-docs.mjs` replaced the blanket outbound-link ban with `ALLOWED_OUTBOUND_HOSTS`, used by both the file scan and the rendered-link check. Regenerated from cache: only `chunk-000.js` and the search index changed.
- **DashcamView:** `container-type: inline-size`; under 440 px the date is hidden and bar text does not wrap. Face box moved down so its label clears the top bar.

**Files changed:**
- `src/views/Home.vue`, `src/components/Solutions.vue`, `src/components/DashcamView.vue`, `src/style.css`, `images/dashcam-interior-highway.webp` (new)
- `src/views/Services/{VideoTelematics,FuelMonitoring,TrackingSolutions}.vue`, `src/router/index.js`
- `tools/import-docs.mjs`, `tools/check-docs.mjs`, `src/docs/content/7.10/chunk-000.js`, `src/docs/search/7.10.js`
- `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `agents.md`

**Why:**
User requests: remove the stats band, modernize Solutions, more video telematics screens on the home page, prices only on Pricing for now, and state the platforms the engine runs on with clickable links.

**Method:**
Generator-level docs change with the checker updated to an explicit allowlist rather than disabled. Shared-rule cleanup instead of scoped overrides for the Solutions cards.

**Verification:**
- `npm run build` passes; `npm run check:docs` passes (521 pages, 8 rendered).
- Audit of /, /video-telematics, /fleet-management, /fuel-monitoring, /tracking-solutions, /pricing at 390, 820 and 1440 px: all OK.
- Screenshots of the video wall (1440, 390) and Solutions (1440); /docs/concepts renders the three links to wialon.com, www.navixy.com and flespi.com.

**Date:** 2026-12-17

**Agent Action:** Removed dead code and a duplicate helper, with no behaviour change.

**What was done:**
- Deleted files nothing imports or links: `src/counter.js`, `src/assets/*` (Vite starter images), `public/icons.svg`, `src/components/Features.vue`, `src/components/api/ApiNavbar.vue`, and the docs recon pages `docs_contents.html`, `docs_home.html`, `drex_index.js`.
- Removed the unused `CTA` import from `Pricing.vue` and `platformUrl` from `src/api/brand.js` (only ApiNavbar read it).
- `src/style.css`: removed 178 lines of rules no template or component uses, with their keyframes and section comments; `.features-grid` dropped from shared selectors (`.solutions-grid` kept).
- `visitStrings` was copied in `tools/import-api-reference.mjs` and `tools/check-api-reference.mjs`; it is now exported once from `tools/white-label.mjs`.
- Checked and kept: all 8 dependencies are used; there are no feature flags (`VITE_CONTACT_ENDPOINT` is configuration); every component emit has a listener; scoped classes reported as unused are bound dynamically; `tools/docs-recon.ps1` and `tools/extract-page-content.ps1` are manual helpers still described in the docs.

**Files changed:**
- Deleted: the files above
- `src/style.css`, `src/views/Pricing.vue`, `src/api/brand.js`, `tools/white-label.mjs`, `tools/import-api-reference.mjs`, `tools/check-api-reference.mjs`
- `IMPLEMENTATION_PLAN.md`, `CHANGELOG.md`, `agents.md`

**Why:**
Requested by the user: remove code that brings no benefit without changing the application.

**Method:**
Searched every file, import, class and export for references (static imports, template classes, dynamic class bindings, HTML/public links) before deleting. A production build was saved before the changes and compared with the build after them.

**Verification:**
- `npm run build`, `npm run check:docs` and `npm run check:api` pass.
- Built CSS 88,984 → 86,185 bytes; JS bundle unchanged apart from 36 bytes (`platformUrl`).
- Overflow/button audit of 23 routes at 390 and 1440 px, and 3 at 820 px: all OK.

## Standing Instructions for ALL Future Agents

> **READ THIS BEFORE MAKING ANY CHANGES.**

1. **Always read `agents.md` and `CHANGELOG.md` first** to understand the history and current state of the project before doing any work.
2. **After completing any task**, add an entry to:
   - `agents.md` → under `## Agent Changelog & Documentation Requirement > Recent Changes Log`
   - `CHANGELOG.md` → under the appropriate `[Unreleased]` section (`Added`, `Changed`, `Fixed`, `Removed`)
3. **Entry format for `agents.md`:**
   ```
   **Date:** YYYY-MM-DD
   **Agent Action:** Short summary of task
   **What was done:** Detailed explanation
   **Files changed:** List of all affected files
   **Why:** Reasoning behind the approach
   **Method:** Technical steps taken
   ```
4. **Never add more than one Google tag** (`gtag.js`) per HTML file.
5. **All new Vue views** go in `src/views/`, components in `src/components/`, and routes must be registered in `src/router/index.js`.
6. **Maintain the glassmorphism dark aesthetic** — navy backgrounds, gold accents, backdrop-filter blur on cards.

# Agent Guidelines & Project Instructions — OneGPS

> **READ THIS FILE COMPLETELY BEFORE MODIFYING THE PROJECT.**
>
> This project is an existing, working application. Your responsibility is to **understand, preserve, improve, and extend the existing system** — not to continuously invent replacement implementations.

---

# 1. Core Engineering Principles

## 1.1 Fix the Root Cause — Never Build Around a Bug

When something is broken, investigate and fix the actual problem.

**DO NOT:**
- Build a second implementation to bypass a broken implementation.
- Create a new component because the existing component has a bug.
- Add another API endpoint because the existing endpoint is malfunctioning.
- Create duplicate state because existing state is not behaving correctly.
- Add CSS overrides repeatedly until the visual problem disappears.
- Add condition after condition to hide an underlying defect.
- Create a new helper when an existing helper should be corrected.
- Replace working architecture just because fixing it requires investigation.

**Required approach:**

```text
Problem
   ↓
Reproduce
   ↓
Trace existing implementation
   ↓
Find root cause
   ↓
Fix root cause
   ↓
Verify affected flows
```

Do not use:

```text
Problem
   ↓
Add workaround
   ↓
Problem still exists
   ↓
Add another workaround
   ↓
Technical debt
```

If an existing implementation is fundamentally incorrect, explain why before replacing it.

---

# 2. Existing Code First

Before writing new code, determine whether the project already contains code that performs the same or a similar function.

Search for:

- components
- composables
- utilities
- services
- API clients
- layouts
- CSS classes
- variables
- router logic
- validation logic
- state management
- helper functions
- constants
- configuration
- existing patterns

The default priority is:

```text
1. Reuse existing code
2. Extend existing code
3. Refactor existing code if necessary
4. Write new code only when none of the above are appropriate
```

New code is the **last option**, not the first.

---

# 3. Do Not Duplicate Existing Functionality

Never create two implementations responsible for the same thing unless there is a documented architectural reason.

Examples:

If the project already has:

```javascript
formatDate()
```

do not create:

```javascript
convertDate()
formatMyDate()
prettyDate()
```

unless their responsibilities are genuinely different.

If there is already a reusable:

```text
Button.vue
Modal.vue
Card.vue
Navbar.vue
ApiService
```

extend or reuse it instead of creating:

```text
NewButton.vue
CustomModal2.vue
BetterCard.vue
NavbarNew.vue
ApiServiceV2
```

Avoid naming patterns such as:

```text
ComponentNew
ComponentFixed
Component2
ComponentFinal
ComponentUpdated
ComponentWorking
```

Those are usually signs that the existing architecture was not properly understood.

---

# 4. Read Before You Write

Before implementing any non-trivial change:

1. Read `agents.md`.
2. Read `CHANGELOG.md`.
3. Inspect the relevant directory.
4. Read the files directly involved.
5. Search for related functionality elsewhere in the project.
6. Identify existing architectural patterns.
7. Trace the current behavior.
8. Determine the root cause or proper extension point.
9. Decide on the smallest safe change.
10. Only then modify the project.

Do not begin coding immediately after receiving a task.

---

# 5. Smallest Correct Change

Prefer the smallest change that completely solves the problem.

Avoid unnecessary:

- rewrites
- abstractions
- dependencies
- components
- services
- directories
- configuration
- global state
- database fields
- CSS systems
- architectural layers

A task affecting one component should generally not result in changes across twenty unrelated files.

Before modifying a file, ask:

> Does this file actually need to change for the requested feature or fix?

If not, leave it alone.

---

# 6. Preserve Working Code

Working code should not be rewritten simply because another implementation appears cleaner.

Refactoring is appropriate when it:

- fixes a demonstrated problem
- removes meaningful duplication
- improves maintainability required by the task
- resolves architectural inconsistency
- prevents an identified bug
- is necessary for the requested feature

Do not perform unrelated refactors while implementing a feature.

For example:

```text
Task: Add a pricing CTA
```

does **not** justify:

```text
Rewrite Navbar
Replace router
Reorganize CSS
Rename every component
Change folder structure
Replace existing animation system
```

Stay within scope.

---

# 7. Follow Existing Architecture

The existing project architecture is the source of truth.

Do not introduce a new architectural pattern unless there is a strong technical reason.

If the project uses:

```text
src/views/
src/components/
src/router/
```

continue using them.

If similar pages use a shared component, use that component.

If API calls go through an existing service layer, do not call APIs directly from random components.

If styling is centralized, do not introduce another styling framework.

Consistency is more valuable than introducing a theoretically cleaner pattern in one isolated feature.

---

# 8. Never Mask Errors

Do not "fix" errors by suppressing them without understanding them.

Avoid:

```javascript
try {
   ...
} catch (e) {}
```

or hiding console errors simply to make the application appear functional.

Errors should either:

- be fixed
- be handled intentionally
- be logged appropriately
- result in a useful user-facing state

Never silently swallow important failures.

---

# 9. Avoid Patch-on-Patch Development

Before adding a new condition, CSS override, watcher, timeout, event listener, or workaround, determine why the current implementation requires it.

Be especially suspicious of:

```css
!important
```

nested overrides, repeated media queries, duplicated event listeners, repeated `setTimeout()` fixes, duplicated watchers, route-specific hacks, and hard-coded exceptions.

One justified exception is acceptable.

Five exceptions usually indicate that the underlying implementation needs correction.

---

# 10. Components Must Have Clear Ownership

Every component should have a clear responsibility.

Do not:

- duplicate business logic across components
- place unrelated functionality into large components
- create components for trivial markup with no reuse value
- create near-identical components for minor visual variations

When multiple screens share substantial UI or behavior, extract or extend a shared component.

When only one small piece differs, use:

- props
- slots
- configuration
- variants

instead of duplicating the entire component.

---

# 11. Prefer Existing Design Tokens and CSS

Before adding a new:

- color
- font size
- spacing rule
- border radius
- shadow
- button style
- card style

search the existing stylesheet.

Use the existing OneGPS design system wherever possible.

Do not introduce slightly different values such as:

```css
#E5AB03
#E6AD03
#E7AC04
```

when the project already defines:

```css
#E6AC03
```

Maintain visual consistency.

---

# 12. No New Dependency Without Need

Do not install a package merely to solve something that:

- Vue already supports
- JavaScript already supports
- CSS already supports
- the project already implements

Before installing a dependency:

1. Verify there is no existing equivalent.
2. Confirm native functionality is insufficient.
3. Consider bundle-size impact.
4. Consider maintenance/security implications.
5. Explain why the dependency is necessary.

Never replace an existing library simply because you personally prefer another one.

---

# 13. Do Not Break Existing Public Contracts

Be careful when changing:

- component props
- event names
- route names
- route paths
- API request formats
- API response handling
- local storage keys
- query parameters
- CSS class contracts
- environment variable names

Search for consumers before changing any shared interface.

If an existing contract must change, update all affected consumers.

---

# 14. Do Not Guess About the Codebase

Never assume that something:

- does not exist
- is unused
- works a certain way
- can safely be deleted
- is legacy
- is duplicated

without searching the project first.

Verify assumptions against the actual repository.

The repository is the source of truth.

---

# 15. Debug Before Rebuilding

When a feature does not work:

1. reproduce the issue
2. identify the responsible component
3. trace data flow
4. inspect relevant state
5. inspect events
6. inspect router behavior if applicable
7. inspect API responses if applicable
8. inspect console/runtime errors
9. identify root cause
10. modify only what is necessary

Do not respond to a bug by rebuilding the feature from scratch unless the existing implementation is demonstrably unrecoverable.

---

# 16. Respect Existing Data Flow

Do not create redundant copies of data unless necessary.

Avoid patterns such as:

```text
API data
→ copied to component state
→ copied to another object
→ watched
→ copied again
```

Prefer a clear source of truth.

For derived values, prefer computed properties when appropriate.

For shared state, follow whatever shared-state architecture already exists in the project.

---

# 17. No Hard-Coded Production Data

Do not hard-code values that should come from:

- configuration
- environment variables
- props
- APIs
- CMS/content objects
- shared constants

Examples include:

- production URLs
- API keys
- credentials
- environment-specific endpoints
- tokens
- secrets

Never commit secrets to the frontend repository.

---

# 18. Preserve Responsive Behaviour

Every frontend change must be checked conceptually against:

- mobile
- tablet
- laptop
- desktop

Do not fix desktop layout by breaking mobile layout.

Avoid arbitrary fixed widths unless required by the design.

Use the project's existing responsive breakpoints where possible.

---

# 19. Preserve Accessibility

Interactive elements should remain semantically correct.

Prefer:

```html
<button>
<a>
<input>
<label>
<nav>
```

over clickable generic elements such as:

```html
<div @click="">
```

Ensure relevant functionality remains usable with:

- keyboard navigation
- focus states
- semantic HTML
- appropriate labels
- reasonable contrast

---

# 20. Remove Dead Code Created by Your Changes

After completing the implementation:

- remove unused imports
- remove obsolete variables
- remove superseded CSS
- remove debug logs
- remove temporary comments
- remove abandoned implementations

Do not leave:

```javascript
// old code
// temporary fix
// maybe use this later
```

unless the comment provides genuine long-term engineering value.

Git provides history. The source code should represent the current implementation.

---

# 21. No Fake Implementations

Do not create functionality that visually appears complete but does not actually work unless the task explicitly asks for a prototype.

Do not add:

- fake buttons
- fake API integrations
- placeholder forms presented as operational
- nonfunctional controls
- fabricated backend responses

If backend functionality is unavailable, clearly separate the UI from the missing integration.

---

# 22. Avoid Overengineering

Do not create enterprise-level abstractions for simple requirements.

For example, a simple reusable CTA does not require:

```text
CTAFactory
CTARepository
CTAService
CTAProvider
CTAAdapter
CTAManager
```

Use straightforward Vue patterns appropriate to the scale of OneGPS.

---

# 23. Security Comes Before Convenience

Never weaken security merely to make a feature work.

Do not:

- expose secrets in frontend code
- disable validation globally
- bypass authentication
- disable authorization checks
- trust client-supplied authorization decisions
- use unsafe HTML unnecessarily
- expose internal debugging data to users

Any authentication or authorization change should preserve existing security boundaries.

---

# 24. Verify Before Declaring Success

Do not claim a feature is fixed merely because code was changed.

After changing the project:

1. review the modified code
2. check imports
3. check syntax
4. check affected routes
5. check related components
6. run available lint/build/test commands
7. inspect errors
8. resolve errors introduced by the change

At minimum, run the project's available production build when feasible.

For Vite projects this will commonly include:

```bash
npm run build
```

Do not ignore build errors.

---

# 25. Do Not Change Unrelated Files

Avoid formatter-driven or automated changes that modify large amounts of unrelated code.

A Git diff should make it easy to understand:

> "These lines changed because of this task."

Large unrelated diffs make debugging and review difficult.

---

# 26. Preserve User-Facing Behaviour Unless Requested

Bug fixes should generally preserve existing:

- layout
- copy
- interaction behavior
- URLs
- navigation patterns

unless changing them is explicitly part of the task.

Do not use a bug report as an opportunity to redesign the product.

---

# 27. Existing Functionality Takes Priority Over New Features

A new feature must not knowingly break an existing one.

When there is tension between the new feature and established behavior, modify the implementation so both work where reasonably possible.

Do not simply remove old functionality to make new functionality easier to implement.

---

# 28. Refactor Before Duplicating

If existing code is almost reusable but not quite, consider safely generalizing it.

Example:

Instead of:

```text
VehicleFeatureCard.vue
MotorbikeFeatureCard.vue
TruckFeatureCard.vue
```

consider:

```text
FeatureCard.vue
```

with appropriate props or slots.

However, do not over-generalize unrelated concepts simply to reduce file count.

---

# 29. Maintain Naming Consistency

Study existing naming conventions before introducing:

- files
- functions
- props
- events
- CSS classes
- route names
- constants

Do not mix naming styles arbitrarily.

If the repository uses:

```text
FleetManagement.vue
VehicleTracking.vue
FuelMonitoring.vue
```

follow the same convention.

---

# 30. Comments Explain Why, Not What

Avoid comments such as:

```javascript
// increment count
count++
```

Useful comments explain architectural reasoning:

```javascript
// SPA navigation does not trigger a full page load,
// so Analytics pageviews must be sent after route changes.
```

Prefer readable code over excessive comments.

---

# 31. No Premature "Cleanup"

Do not delete unfamiliar files merely because they appear unused.

Before deletion:

- search imports
- search route references
- search dynamic usage
- inspect build/config references

Some assets and files may be referenced dynamically.

---

# 32. Protect Project Configuration

Take extra care when modifying:

```text
package.json
vite.config.*
src/main.js
src/router/index.js
.env*
index.html
```

These files have application-wide effects.

Do not modify them unnecessarily for a local component problem.

---

# 33. Task Scope Discipline

For every task determine:

```text
Requested change
↓
Files directly responsible
↓
Dependencies affected
↓
Minimum implementation
```

Do not turn small tasks into broad architecture projects unless the existing architecture makes the requested change impossible or unsafe.

---

# 34. Stop and Reassess When Complexity Explodes

If a seemingly simple task starts requiring:

- many new files
- multiple workarounds
- duplicated logic
- global configuration changes
- extensive CSS overrides

stop implementation and reassess the root cause.

Unexpected complexity is often evidence that the wrong extension point is being used.

---

# 35. Change Priority

When deciding how to implement something, use this order:

```text
Correctness
↓
Security
↓
Preservation of existing behavior
↓
Consistency with current architecture
↓
Maintainability
↓
Performance
↓
Developer convenience
```

---

# 36. Required Agent Workflow

For any significant task follow:

## Step 1 — Understand

Read:

```text
agents.md
CHANGELOG.md
relevant source files
related components
related styles
related routes
```

## Step 2 — Investigate

Determine:

```text
How does it currently work?
Where does the behavior originate?
Is similar functionality already implemented?
Is this a bug or a missing feature?
What is the root cause?
```

## Step 3 — Plan

Identify:

- files that genuinely need modification
- existing functionality to reuse
- risks
- expected behavior

## Step 4 — Implement

Make the smallest correct change.

## Step 5 — Verify

Check:

- requested functionality
- existing related functionality
- responsive behavior
- runtime errors
- build errors

## Step 6 — Clean

Remove:

- temporary code
- console logs
- obsolete imports
- superseded code

## Step 7 — Document

Update:

```text
agents.md
CHANGELOG.md
```

for significant changes.

---

# Critical Requirement: Google Tag (`gtag.js`)

Whenever creating any **new HTML page, HTML entrypoint, or HTML template**, you MUST copy the Google tag immediately after the opening `<head>` element.

## Rules

1. **Placement:** Immediately after `<head>`, before other head elements.
2. **No duplicates:** Never add more than one Google tag to an HTML document.
3. **Vue SPA views do not require independent copies of the script.** SPA route navigation is handled by the existing router Analytics implementation.
4. Before inserting the tag, verify that it is not already present.

## Exact Google Tag

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-F5BVYX6K72"></script>
<script>
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    dataLayer.push(arguments);
  }

  gtag('js', new Date());
  gtag('config', 'G-F5BVYX6K72');
</script>
```

---

# Project Overview & Tech Stack

- **Project:** OneGPS
- **Product:** Modern premium GPS tracking and telematics solutions
- **Framework:** Vue 3
- **Build Tool:** Vite
- **Routing:** Vue Router
- **Styling:** Vanilla CSS
- **Visual Direction:** Premium dark interface, navy backgrounds, gold accents and restrained glassmorphism
- **Primary HTML Entry:** `index.html`

---

# Vue Project Structure

Follow the established structure.

```text
src/
├── components/
├── views/
├── router/
│   └── index.js
├── main.js
└── style.css
```

## Views

Full pages belong under:

```text
src/views/
```

## Components

Reusable UI belongs under:

```text
src/components/
```

Do not put full pages inside the component directory.

Do not create a component for every trivial piece of markup.

## Routing

Any navigable Vue view must be registered appropriately in:

```text
src/router/index.js
```

Before creating a route:

1. check that it does not already exist
2. follow existing route naming conventions
3. preserve existing URLs unless a URL change is requested

---

# OneGPS Design Standards

Maintain the established premium OneGPS visual identity.

Primary characteristics:

- dark navy backgrounds
- gold accents
- clean typography
- generous spacing
- restrained gradients
- subtle glass effects
- responsive layouts
- professional telematics imagery
- polished enterprise appearance

Avoid excessive:

- glow effects
- animations
- gradients
- blur
- oversized typography
- decorative elements

Premium design should feel deliberate rather than visually noisy.

---

# Existing Animation System

The application already contains the global:

```text
v-reveal
```

directive.

Before introducing another animation library or implementation, determine whether `v-reveal` can satisfy the requirement.

Do not create competing scroll-animation systems without a documented reason.

---

# Analytics Architecture

OneGPS is a Vue SPA.

The Google Analytics base tag is located in:

```text
index.html
```

Route changes are tracked through the existing:

```javascript
router.afterEach(...)
```

implementation in:

```text
src/router/index.js
```

Do not create another router Analytics implementation unless replacing the existing one intentionally.

Do not insert repeated Google Analytics scripts into Vue components.

---

# Content Standards

OneGPS should communicate as a professional telematics platform.

Where relevant, use accurate industry terminology such as:

- GNSS/GPS tracking
- fleet telematics
- geofencing
- CAN bus
- OBD-II
- fuel monitoring
- capacitive fuel sensors
- driver behavior
- immobilization
- IoT devices
- telemetry
- API integration
- real-time tracking
- overspeed monitoring

Do not invent product capabilities.

Existing or requested capabilities should guide product copy.

---

# Agent Changelog & Documentation Requirement

## CRITICAL RULE FOR ALL AGENTS

After completing a **significant**:

- feature
- bug fix
- integration
- architectural change
- refactor
- configuration change

document the work.

Update:

```text
agents.md
```

and:

```text
CHANGELOG.md
```

Do not create entries for extremely trivial changes that add no useful historical context.

---

# CHANGELOG.md Requirements

Follow the existing Keep a Changelog structure.

Add entries under:

```text
[Unreleased]

Added
Changed
Fixed
Removed
Security
```

Use the category appropriate to the change.

Keep entries concise and user/developer meaningful.

---

# agents.md Change Log Format

Use:

```markdown
**Date:** YYYY-MM-DD

**Agent Action:** Short description

**What was done:**
- Change 1
- Change 2

**Files changed:**
- path/to/file
- path/to/file

**Why:**
Explanation of why the change was necessary.

**Method:**
Technical explanation of how it was implemented.

**Verification:**
- Build/test performed
- Relevant behavior checked
```

---

# Existing Project History

## Date: 2026-10-04

### Agent Action
Vue 3 SPA finalization, UI refinement and content overhaul.

### Changes

#### Analytics Routing Fix

Google Analytics is loaded from `index.html`.

Because Vue Router performs client-side navigation without full HTML reloads, `src/router/index.js` contains a `router.afterEach` hook that sends Analytics pageview events after navigation.

Do not duplicate this functionality.

#### UI & Aesthetics

Introduced a global Vue:

```text
v-reveal
```

directive in:

```text
src/main.js
```

and corresponding reveal styles in:

```text
src/style.css
```

Enhanced:

```text
feature-card
solution-card
btn-primary
```

with the established OneGPS premium visual style.

#### Content

Professionalized copy in:

```text
Home.vue
Solutions.vue
Industries.vue
```

including relevant telematics terminology.

#### HTML Cleanup

Corrected duplicate nested:

```text
.feature-card
.benefit-card
```

elements in:

```text
Home.vue
FleetManagement.vue
```

---

# Date: 2026-10-04 — Session 2

## Favicon Update

Replaced the generic Vite favicon with a custom OneGPS favicon.

Brand colors:

```text
Navy: #00172D
Gold: #E6AC03
```

Updated:

```text
public/favicon.svg
index.html
```

Additional browser metadata was added for Safari, Chrome/Android and Windows integration.

Do not replace these values with arbitrary alternatives without a branding requirement.

---

# CHANGELOG.md Creation

A project-level:

```text
CHANGELOG.md
```

was introduced using the Keep a Changelog convention.

Future significant changes must continue using this file.

---

# Final Standing Rules

Every future agent working on OneGPS must follow these rules:

1. Read `agents.md` before modifying the project.
2. Read `CHANGELOG.md` before significant work.
3. Understand existing functionality before coding.
4. Search the repository before creating anything new.
5. Fix root causes rather than layering workarounds over problems.
6. Reuse existing code whenever possible.
7. Extend existing code before creating parallel implementations.
8. Never duplicate functionality without a documented reason.
9. Follow existing architecture and conventions.
10. Make the smallest correct change.
11. Do not rewrite working code unnecessarily.
12. Do not perform unrelated refactors.
13. Do not introduce dependencies unnecessarily.
14. Do not suppress errors merely to hide them.
15. Do not create duplicate state or competing sources of truth.
16. Preserve existing public interfaces where possible.
17. Never expose secrets in frontend code.
18. Preserve responsive behavior.
19. Preserve accessibility.
20. Avoid patch-on-patch CSS and JavaScript.
21. Remove temporary and obsolete code after implementation.
22. Do not create fake or nonfunctional production features.
23. Do not guess about the repository — inspect it.
24. Do not delete unfamiliar code without checking its usage.
25. Do not modify global configuration for local problems unless necessary.
26. Test or build the project after significant modifications.
27. Never claim success when verification fails.
28. Document significant changes in `agents.md`.
29. Document significant changes in `CHANGELOG.md`.
30. Never add duplicate `gtag.js` implementations.
31. Preserve the existing OneGPS visual language.
32. Prefer maintainability and consistency over cleverness.
33. When implementation complexity unexpectedly grows, stop and investigate why.
34. A bug should normally result in a **fix**, not a second implementation.
35. Existing code is the starting point. **Build on it; do not build around it.**

---

# Golden Rule

> **Understand first. Reuse second. Modify third. Create new code only when necessary.**

And when something is broken:

> **Do not build a new solution on top of the problem. Find the cause and fix the problem at its source.**

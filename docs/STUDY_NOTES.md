# Frontend Engineering & Observatory Notes

Incremental notes on semantic HTML, CSS layout, media streaming, accessibility, and deployment.

## UI & responsive check note #2

- **Date:** 2026-09-10
- **Topic:** `ui-audit-02`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 2).

## Dedicated compositor layers for video

- **Date:** 2026-09-25
- **Topic:** `gpu-layer`
- **Note:** Promote full-bleed background `<video>` elements with `transform: translateZ(0)` to avoid overlay repaint stalls.

## UI & responsive check note #6

- **Date:** 2026-10-03
- **Topic:** `ui-audit-06`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 6).

## Frontend loading & runtime note #7

- **Date:** 2026-10-04
- **Topic:** `web-perf-07`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 7).

## Limiting active 4K video decoders

- **Date:** 2026-10-07
- **Topic:** `single-decoder`
- **Note:** Unload inactive `<video>` sources (`removeAttribute('src'); load()`) to avoid exhausting hardware decoder pools.

## Keyboard focus visibility

- **Date:** 2026-10-07
- **Topic:** `focus-visible`
- **Note:** Use `:focus-visible` outlines on interactive controls so keyboard navigation stays clear without distracting mouse clicks.

## UI & responsive check note #8

- **Date:** 2026-10-07
- **Topic:** `ui-audit-08`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 8).

## Trimming unused webfont families

- **Date:** 2026-10-08
- **Topic:** `font-subsets`
- **Note:** Remove unused Google Font families from `<link>` requests to shorten critical render paths.

## UI & responsive check note #4

- **Date:** 2026-10-08
- **Topic:** `ui-audit-04`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 4).

## UI & responsive check note #10

- **Date:** 2026-10-12
- **Topic:** `ui-audit-10`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 10).

## UI & responsive check note #19

- **Date:** 2026-10-12
- **Topic:** `ui-audit-19`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 19).

## UI & responsive check note #15

- **Date:** 2026-10-12
- **Topic:** `ui-audit-15`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 15).

## Frontend loading & runtime note #10

- **Date:** 2026-10-13
- **Topic:** `web-perf-10`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 10).

## UI & responsive check note #9

- **Date:** 2026-10-16
- **Topic:** `ui-audit-09`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 9).

## Mobile viewport overflow checks

- **Date:** 2026-10-17
- **Topic:** `overflow-audit`
- **Note:** Verify `scrollWidth <= innerWidth` at `390x844` and intermediate split-screen widths (~`1093px`).

## Frontend loading & runtime note #12

- **Date:** 2026-10-17
- **Topic:** `web-perf-12`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 12).

## H.264 vs HEVC browser compatibility

- **Date:** 2026-10-25
- **Topic:** `codec-compat`
- **Note:** Prefer H.264 (`avc1`) over HEVC (`hvc1`) for universal playback across Windows/Linux Firefox and Chrome.

## UI & responsive check note #17

- **Date:** 2026-10-27
- **Topic:** `ui-audit-17`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 17).

## Fluid typography with clamp()

- **Date:** 2026-10-28
- **Topic:** `clamp-fluid`
- **Note:** Scale headings smoothly with `clamp(min, vw, max)` to reduce breakpoint jumps across tablet and laptop widths.

## Least-privilege Content-Security-Policy

- **Date:** 2026-10-29
- **Topic:** `csp-meta`
- **Note:** Restrict `script-src`, `style-src`, `media-src`, and `img-src` explicitly to required origins.

## Comfortable mobile tap targets

- **Date:** 2026-11-04
- **Topic:** `touch-targets`
- **Note:** Keep icon toggles and drawer controls cleanly spaced and readable down to `390px` mobile viewports.

## UI & responsive check note #13

- **Date:** 2026-11-05
- **Topic:** `ui-audit-13`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 13).

## Pre-launch zero-error walkthrough

- **Date:** 2026-11-06
- **Topic:** `console-zero`
- **Note:** Validate balanced HTML tags, unique IDs, syntax via `node --check`, and zero runtime console/network errors.

## Frontend loading & runtime note #2

- **Date:** 2026-11-07
- **Topic:** `web-perf-02`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 2).

## Sitemap, robots.txt, and canonical URLs

- **Date:** 2026-11-09
- **Topic:** `seo-sitemap`
- **Note:** Pair `robots.txt`, `sitemap.xml`, `<link rel='canonical'>`, and JSON-LD `WebSite` schema for clean indexing.

## Disabling Jekyll on GitHub Pages

- **Date:** 2026-11-10
- **Topic:** `gh-pages-nojekyll`
- **Note:** Commit an empty `.nojekyll` file at repo root so static files and folders serve directly without filtering.

## Accessible landmark hierarchy

- **Date:** 2026-11-10
- **Topic:** `semantic-landmarks`
- **Note:** Structure pages with one `<h1>`, `<header>`, `<nav>`, `<main>`, `<aside>`, and `<footer role='contentinfo'>`.

## UI & responsive check note #5

- **Date:** 2026-11-10
- **Topic:** `ui-audit-05`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 5).

## UI & responsive check note #18

- **Date:** 2026-11-10
- **Topic:** `ui-audit-18`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 18).

## Overflow-safe CSS Grid tracks

- **Date:** 2026-11-10
- **Topic:** `grid-minmax`
- **Note:** Use `minmax(0, 1fr)` instead of bare `1fr` so long content never forces grid items wider than the viewport.

## Frontend loading & runtime note #3

- **Date:** 2026-11-10
- **Topic:** `web-perf-03`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 3).

## UI & responsive check note #14

- **Date:** 2026-11-14
- **Topic:** `ui-audit-14`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 14).

## Frontend loading & runtime note #9

- **Date:** 2026-11-14
- **Topic:** `web-perf-09`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 9).

## Readable copy over dynamic media

- **Date:** 2026-11-14
- **Topic:** `contrast-scrim`
- **Note:** Layer subtle directional linear-gradient scrims beneath hero headlines to protect contrast across bright video frames.

## Frontend loading & runtime note #15

- **Date:** 2026-11-14
- **Topic:** `web-perf-15`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 15).

## Frontend loading & runtime note #19

- **Date:** 2026-11-21
- **Topic:** `web-perf-19`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 19).

## Respecting prefers-reduced-motion

- **Date:** 2026-11-23
- **Topic:** `reduced-motion`
- **Note:** Collapse non-essential animations and transitions inside `@media (prefers-reduced-motion: reduce)`.

## Frontend loading & runtime note #16

- **Date:** 2026-11-28
- **Topic:** `web-perf-16`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 16).

## Frontend loading & runtime note #18

- **Date:** 2026-12-01
- **Topic:** `web-perf-18`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 18).

## Chunked HTTP 206 streaming for MP4

- **Date:** 2026-12-03
- **Topic:** `http-range-206`
- **Note:** Serve open-ended `Range` headers in bounded chunks and destroy streams on `res.close` to prevent stalled seeks.

## UI & responsive check note #1

- **Date:** 2026-12-03
- **Topic:** `ui-audit-01`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 1).

## Sticky positioning with overflow-x: clip

- **Date:** 2026-12-05
- **Topic:** `overflow-clip`
- **Note:** Prefer `overflow-x: clip` on `body` instead of `hidden` so `position: sticky` sidebars remain functional.

## Frontend loading & runtime note #14

- **Date:** 2026-12-06
- **Topic:** `web-perf-14`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 14).

## Polite announcements for tab changes

- **Date:** 2026-12-11
- **Topic:** `aria-live`
- **Note:** Update an `aria-live='polite'` status region when switching single-page tabs or search result counts.

## Handling static-host file caps

- **Date:** 2026-12-11
- **Topic:** `cdn-media-limits`
- **Note:** Keep individual files below host limits (25 MiB Cloudflare Pages, 100 MB Git/Vercel Hobby) or offload heavy video to object storage.

## Lightweight thumbnails vs full media

- **Date:** 2026-12-12
- **Topic:** `lazy-thumbs`
- **Note:** Use small compressed thumbnails inside card strips and load full-resolution streams only on the active view.

## Dual-stack localhost preview servers

- **Date:** 2026-12-14
- **Topic:** `dual-stack-local`
- **Note:** Bind local dev servers to both `127.0.0.1` and `::1` so macOS `localhost` and `127.0.0.1` resolve cleanly.

## Absolute URLs for OpenGraph previews

- **Date:** 2026-12-14
- **Topic:** `og-cards`
- **Note:** Use full `https://` URLs in `og:image`, `og:url`, and `twitter:image` so social crawlers render link cards cleanly.

## Frontend loading & runtime note #6

- **Date:** 2026-12-14
- **Topic:** `web-perf-06`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 6).

## Aligning numeric columns with tabular-nums

- **Date:** 2026-12-15
- **Topic:** `tabular-nums`
- **Note:** Apply `font-variant-numeric: tabular-nums` to telemetry readouts, timers, and comparison tables to prevent jitter.

## Web streaming with faststart moov atoms

- **Date:** 2026-12-15
- **Topic:** `faststart-moov`
- **Note:** Keep MP4 `moov` metadata before `mdat` and provide crisp `.jpg` posters so first frames render instantly.

## Auditing case-sensitive asset paths

- **Date:** 2026-12-17
- **Topic:** `case-sensitive`
- **Note:** Check exact filename casing locally on macOS so Linux static hosts never hit 404 errors on deployment.

## UI & responsive check note #7

- **Date:** 2026-12-21
- **Topic:** `ui-audit-07`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 7).

## UI & responsive check note #12

- **Date:** 2026-12-23
- **Topic:** `ui-audit-12`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 12).

## UI & responsive check note #3

- **Date:** 2026-12-24
- **Topic:** `ui-audit-03`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 3).

## Frontend loading & runtime note #11

- **Date:** 2026-12-24
- **Topic:** `web-perf-11`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 11).

## Frontend loading & runtime note #13

- **Date:** 2026-12-26
- **Topic:** `web-perf-13`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 13).

## Explicit versioned asset queries

- **Date:** 2026-12-28
- **Topic:** `cache-busting`
- **Note:** Bump `?v=N` query params on static CSS/JS edits when hosts serve long-lived asset caches.

## Hardening external links

- **Date:** 2026-12-28
- **Topic:** `rel-noopener`
- **Note:** Include `rel='noopener noreferrer'` on every `target='_blank'` anchor for security and privacy.

## Frontend loading & runtime note #17

- **Date:** 2026-12-28
- **Topic:** `web-perf-17`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 17).

## Relative URLs for subpath hosting

- **Date:** 2026-12-28
- **Topic:** `relative-paths`
- **Note:** Avoid leading `/` asset paths so static sites work identically at `/`, `/repo/`, and localhost.

## UI & responsive check note #16

- **Date:** 2026-12-28
- **Topic:** `ui-audit-16`
- **Note:** Logged layout, typography, spacing, and contrast refinement checks for responsive web interfaces (audit pass 16).

## Frontend loading & runtime note #1

- **Date:** 2026-12-28
- **Topic:** `web-perf-01`
- **Note:** Documented asset weight, script execution, DOM update batching, and rendering budget checks (pass 1).

### 390px/1093px/1440px viewport checks (loading & paint budget)

- **Date:** 2026-08-10
- **Area:** `qa/responsive`
- **Focus:** Applied loading & paint budget review covering 390px/1093px/1440px viewport checks.

### 390px/1093px/1440px viewport checks (accessibility & link audit)

- **Date:** 2026-08-10
- **Area:** `qa/responsive`
- **Focus:** Applied accessibility & link audit review covering 390px/1093px/1440px viewport checks.

### HTTP 206 streaming & single decoder (cross-browser notes)

- **Date:** 2026-08-10
- **Area:** `media/video`
- **Focus:** Applied cross-browser notes review covering http 206 streaming & single decoder.

### 390px/1093px/1440px viewport checks (cross-browser notes)

- **Date:** 2026-08-10
- **Area:** `qa/responsive`
- **Focus:** Applied cross-browser notes review covering 390px/1093px/1440px viewport checks.

### Static hosting & path integrity (accessibility & link audit)

- **Date:** 2026-08-10
- **Area:** `deploy/pages`
- **Focus:** Applied accessibility & link audit review covering static hosting & path integrity.

### HTTP 206 streaming & single decoder (key takeaways)

- **Date:** 2026-08-18
- **Area:** `media/video`
- **Focus:** Applied key takeaways review covering http 206 streaming & single decoder.

### Reduced motion & GPU layers (design-token consistency)

- **Date:** 2026-08-18
- **Area:** `css/motion`
- **Focus:** Applied design-token consistency review covering reduced motion & gpu layers.

### Canonical, OG & JSON-LD metadata (implementation notes)

- **Date:** 2026-08-18
- **Area:** `html/seo`
- **Focus:** Applied implementation notes review covering canonical, og & json-ld metadata.

### 390px/1093px/1440px viewport checks (verification checklist)

- **Date:** 2026-08-18
- **Area:** `qa/responsive`
- **Focus:** Applied verification checklist review covering 390px/1093px/1440px viewport checks.

### Canonical, OG & JSON-LD metadata (design-token consistency)

- **Date:** 2026-08-18
- **Area:** `html/seo`
- **Focus:** Applied design-token consistency review covering canonical, og & json-ld metadata.

### 390px/1093px/1440px viewport checks (design-token consistency)

- **Date:** 2026-08-19
- **Area:** `qa/responsive`
- **Focus:** Applied design-token consistency review covering 390px/1093px/1440px viewport checks.

### HTTP 206 streaming & single decoder (implementation notes)

- **Date:** 2026-08-19
- **Area:** `media/video`
- **Focus:** Applied implementation notes review covering http 206 streaming & single decoder.

### Fluid clamp() & tabular numerals (cross-browser notes)

- **Date:** 2026-08-19
- **Area:** `css/type`
- **Focus:** Applied cross-browser notes review covering fluid clamp() & tabular numerals.

### Fluid clamp() & tabular numerals (design-token consistency)

- **Date:** 2026-08-19
- **Area:** `css/type`
- **Focus:** Applied design-token consistency review covering fluid clamp() & tabular numerals.

### Overflow-safe CSS Grid layouts (loading & paint budget)

- **Date:** 2026-08-19
- **Area:** `css/grid`
- **Focus:** Applied loading & paint budget review covering overflow-safe css grid layouts.

### Fluid clamp() & tabular numerals (key takeaways)

- **Date:** 2026-08-19
- **Area:** `css/type`
- **Focus:** Applied key takeaways review covering fluid clamp() & tabular numerals.

### Static hosting & path integrity (loading & paint budget)

- **Date:** 2026-08-22
- **Area:** `deploy/pages`
- **Focus:** Applied loading & paint budget review covering static hosting & path integrity.

### Landmarks, contrast & focus rings (accessibility & link audit)

- **Date:** 2026-08-22
- **Area:** `html/aria`
- **Focus:** Applied accessibility & link audit review covering landmarks, contrast & focus rings.

### Reduced motion & GPU layers (accessibility & link audit)

- **Date:** 2026-08-22
- **Area:** `css/motion`
- **Focus:** Applied accessibility & link audit review covering reduced motion & gpu layers.

### Canonical, OG & JSON-LD metadata (loading & paint budget)

- **Date:** 2026-08-31
- **Area:** `html/seo`
- **Focus:** Applied loading & paint budget review covering canonical, og & json-ld metadata.

### Landmarks, contrast & focus rings (design-token consistency)

- **Date:** 2026-08-31
- **Area:** `html/aria`
- **Focus:** Applied design-token consistency review covering landmarks, contrast & focus rings.

### HTTP 206 streaming & single decoder (debugging notes)

- **Date:** 2026-08-31
- **Area:** `media/video`
- **Focus:** Applied debugging notes review covering http 206 streaming & single decoder.

### HTTP 206 streaming & single decoder (deployment reference)

- **Date:** 2026-08-31
- **Area:** `media/video`
- **Focus:** Applied deployment reference review covering http 206 streaming & single decoder.

### Landmarks, contrast & focus rings (debugging notes)

- **Date:** 2026-09-01
- **Area:** `html/aria`
- **Focus:** Applied debugging notes review covering landmarks, contrast & focus rings.

### Posters, thumbs & cache versioning (layout review log)

- **Date:** 2026-09-01
- **Area:** `media/assets`
- **Focus:** Applied layout review log review covering posters, thumbs & cache versioning.

### Posters, thumbs & cache versioning (design-token consistency)

- **Date:** 2026-09-01
- **Area:** `media/assets`
- **Focus:** Applied design-token consistency review covering posters, thumbs & cache versioning.

### Posters, thumbs & cache versioning (cross-browser notes)

- **Date:** 2026-09-01
- **Area:** `media/assets`
- **Focus:** Applied cross-browser notes review covering posters, thumbs & cache versioning.

### Landmarks, contrast & focus rings (key takeaways)

- **Date:** 2026-09-01
- **Area:** `html/aria`
- **Focus:** Applied key takeaways review covering landmarks, contrast & focus rings.

### Fluid clamp() & tabular numerals (verification checklist)

- **Date:** 2026-09-01
- **Area:** `css/type`
- **Focus:** Applied verification checklist review covering fluid clamp() & tabular numerals.

### Canonical, OG & JSON-LD metadata (deployment reference)

- **Date:** 2026-09-01
- **Area:** `html/seo`
- **Focus:** Applied deployment reference review covering canonical, og & json-ld metadata.

### Static hosting & path integrity (key takeaways)

- **Date:** 2026-10-09
- **Area:** `deploy/pages`
- **Focus:** Applied key takeaways review covering static hosting & path integrity.

### Posters, thumbs & cache versioning (debugging notes)

- **Date:** 2026-10-09
- **Area:** `media/assets`
- **Focus:** Applied debugging notes review covering posters, thumbs & cache versioning.

### Landmarks, contrast & focus rings (verification checklist)

- **Date:** 2026-10-09
- **Area:** `html/aria`
- **Focus:** Applied verification checklist review covering landmarks, contrast & focus rings.

### Overflow-safe CSS Grid layouts (layout review log)

- **Date:** 2026-10-09
- **Area:** `css/grid`
- **Focus:** Applied layout review log review covering overflow-safe css grid layouts.

### Overflow-safe CSS Grid layouts (verification checklist)

- **Date:** 2026-10-09
- **Area:** `css/grid`
- **Focus:** Applied verification checklist review covering overflow-safe css grid layouts.

### Fluid clamp() & tabular numerals (layout review log)

- **Date:** 2026-10-09
- **Area:** `css/type`
- **Focus:** Applied layout review log review covering fluid clamp() & tabular numerals.

### Reduced motion & GPU layers (deployment reference)

- **Date:** 2026-10-09
- **Area:** `css/motion`
- **Focus:** Applied deployment reference review covering reduced motion & gpu layers.

### Landmarks, contrast & focus rings (implementation notes)

- **Date:** 2026-10-09
- **Area:** `html/aria`
- **Focus:** Applied implementation notes review covering landmarks, contrast & focus rings.

### Canonical, OG & JSON-LD metadata (cross-browser notes)

- **Date:** 2026-10-09
- **Area:** `html/seo`
- **Focus:** Applied cross-browser notes review covering canonical, og & json-ld metadata.

### Fluid clamp() & tabular numerals (debugging notes)

- **Date:** 2026-10-31
- **Area:** `css/type`
- **Focus:** Applied debugging notes review covering fluid clamp() & tabular numerals.

### Fluid clamp() & tabular numerals (implementation notes)

- **Date:** 2026-10-31
- **Area:** `css/type`
- **Focus:** Applied implementation notes review covering fluid clamp() & tabular numerals.

### Fluid clamp() & tabular numerals (accessibility & link audit)

- **Date:** 2026-10-31
- **Area:** `css/type`
- **Focus:** Applied accessibility & link audit review covering fluid clamp() & tabular numerals.

### Reduced motion & GPU layers (implementation notes)

- **Date:** 2026-10-31
- **Area:** `css/motion`
- **Focus:** Applied implementation notes review covering reduced motion & gpu layers.

### 390px/1093px/1440px viewport checks (key takeaways)

- **Date:** 2026-10-31
- **Area:** `qa/responsive`
- **Focus:** Applied key takeaways review covering 390px/1093px/1440px viewport checks.

### Posters, thumbs & cache versioning (verification checklist)

- **Date:** 2026-10-31
- **Area:** `media/assets`
- **Focus:** Applied verification checklist review covering posters, thumbs & cache versioning.

### Landmarks, contrast & focus rings (cross-browser notes)

- **Date:** 2026-10-31
- **Area:** `html/aria`
- **Focus:** Applied cross-browser notes review covering landmarks, contrast & focus rings.

### HTTP 206 streaming & single decoder (verification checklist)

- **Date:** 2026-10-31
- **Area:** `media/video`
- **Focus:** Applied verification checklist review covering http 206 streaming & single decoder.

### Overflow-safe CSS Grid layouts (cross-browser notes)

- **Date:** 2026-11-03
- **Area:** `css/grid`
- **Focus:** Applied cross-browser notes review covering overflow-safe css grid layouts.

### Overflow-safe CSS Grid layouts (deployment reference)

- **Date:** 2026-11-03
- **Area:** `css/grid`
- **Focus:** Applied deployment reference review covering overflow-safe css grid layouts.

### Canonical, OG & JSON-LD metadata (key takeaways)

- **Date:** 2026-11-03
- **Area:** `html/seo`
- **Focus:** Applied key takeaways review covering canonical, og & json-ld metadata.

### Reduced motion & GPU layers (layout review log)

- **Date:** 2026-11-03
- **Area:** `css/motion`
- **Focus:** Applied layout review log review covering reduced motion & gpu layers.

### 390px/1093px/1440px viewport checks (implementation notes)

- **Date:** 2026-11-03
- **Area:** `qa/responsive`
- **Focus:** Applied implementation notes review covering 390px/1093px/1440px viewport checks.

### Overflow-safe CSS Grid layouts (implementation notes)

- **Date:** 2026-11-05
- **Area:** `css/grid`
- **Focus:** Applied implementation notes review covering overflow-safe css grid layouts.

### HTTP 206 streaming & single decoder (loading & paint budget)

- **Date:** 2026-11-05
- **Area:** `media/video`
- **Focus:** Applied loading & paint budget review covering http 206 streaming & single decoder.

### Reduced motion & GPU layers (key takeaways)

- **Date:** 2026-11-05
- **Area:** `css/motion`
- **Focus:** Applied key takeaways review covering reduced motion & gpu layers.

### Reduced motion & GPU layers (loading & paint budget)

- **Date:** 2026-11-10
- **Area:** `css/motion`
- **Focus:** Applied loading & paint budget review covering reduced motion & gpu layers.

### HTTP 206 streaming & single decoder (layout review log)

- **Date:** 2026-11-10
- **Area:** `media/video`
- **Focus:** Applied layout review log review covering http 206 streaming & single decoder.

### Static hosting & path integrity (implementation notes)

- **Date:** 2026-11-10
- **Area:** `deploy/pages`
- **Focus:** Applied implementation notes review covering static hosting & path integrity.

### Fluid clamp() & tabular numerals (deployment reference)

- **Date:** 2026-11-10
- **Area:** `css/type`
- **Focus:** Applied deployment reference review covering fluid clamp() & tabular numerals.

### Reduced motion & GPU layers (cross-browser notes)

- **Date:** 2026-11-10
- **Area:** `css/motion`
- **Focus:** Applied cross-browser notes review covering reduced motion & gpu layers.

### Landmarks, contrast & focus rings (loading & paint budget)

- **Date:** 2026-11-12
- **Area:** `html/aria`
- **Focus:** Applied loading & paint budget review covering landmarks, contrast & focus rings.

### Static hosting & path integrity (debugging notes)

- **Date:** 2026-11-12
- **Area:** `deploy/pages`
- **Focus:** Applied debugging notes review covering static hosting & path integrity.

### Posters, thumbs & cache versioning (loading & paint budget)

- **Date:** 2026-11-12
- **Area:** `media/assets`
- **Focus:** Applied loading & paint budget review covering posters, thumbs & cache versioning.

### Static hosting & path integrity (verification checklist)

- **Date:** 2026-11-18
- **Area:** `deploy/pages`
- **Focus:** Applied verification checklist review covering static hosting & path integrity.

### Overflow-safe CSS Grid layouts (accessibility & link audit)

- **Date:** 2026-11-18
- **Area:** `css/grid`
- **Focus:** Applied accessibility & link audit review covering overflow-safe css grid layouts.

### 390px/1093px/1440px viewport checks (deployment reference)

- **Date:** 2026-11-18
- **Area:** `qa/responsive`
- **Focus:** Applied deployment reference review covering 390px/1093px/1440px viewport checks.

### HTTP 206 streaming & single decoder (design-token consistency)

- **Date:** 2026-11-18
- **Area:** `media/video`
- **Focus:** Applied design-token consistency review covering http 206 streaming & single decoder.

### Reduced motion & GPU layers (verification checklist)

- **Date:** 2026-11-18
- **Area:** `css/motion`
- **Focus:** Applied verification checklist review covering reduced motion & gpu layers.

### Static hosting & path integrity (design-token consistency)

- **Date:** 2026-11-21
- **Area:** `deploy/pages`
- **Focus:** Applied design-token consistency review covering static hosting & path integrity.

### Posters, thumbs & cache versioning (key takeaways)

- **Date:** 2026-11-21
- **Area:** `media/assets`
- **Focus:** Applied key takeaways review covering posters, thumbs & cache versioning.

### 390px/1093px/1440px viewport checks (layout review log)

- **Date:** 2026-11-21
- **Area:** `qa/responsive`
- **Focus:** Applied layout review log review covering 390px/1093px/1440px viewport checks.

### Fluid clamp() & tabular numerals (loading & paint budget)

- **Date:** 2026-11-21
- **Area:** `css/type`
- **Focus:** Applied loading & paint budget review covering fluid clamp() & tabular numerals.

### 390px/1093px/1440px viewport checks (debugging notes)

- **Date:** 2026-11-30
- **Area:** `qa/responsive`
- **Focus:** Applied debugging notes review covering 390px/1093px/1440px viewport checks.

### Landmarks, contrast & focus rings (deployment reference)

- **Date:** 2026-11-30
- **Area:** `html/aria`
- **Focus:** Applied deployment reference review covering landmarks, contrast & focus rings.

### Overflow-safe CSS Grid layouts (debugging notes)

- **Date:** 2026-11-30
- **Area:** `css/grid`
- **Focus:** Applied debugging notes review covering overflow-safe css grid layouts.

### Canonical, OG & JSON-LD metadata (verification checklist)

- **Date:** 2026-12-01
- **Area:** `html/seo`
- **Focus:** Applied verification checklist review covering canonical, og & json-ld metadata.

### Static hosting & path integrity (deployment reference)

- **Date:** 2026-12-14
- **Area:** `deploy/pages`
- **Focus:** Applied deployment reference review covering static hosting & path integrity.

### Canonical, OG & JSON-LD metadata (debugging notes)

- **Date:** 2026-12-14
- **Area:** `html/seo`
- **Focus:** Applied debugging notes review covering canonical, og & json-ld metadata.

### Static hosting & path integrity (cross-browser notes)

- **Date:** 2026-12-14
- **Area:** `deploy/pages`
- **Focus:** Applied cross-browser notes review covering static hosting & path integrity.

### Posters, thumbs & cache versioning (accessibility & link audit)

- **Date:** 2026-12-14
- **Area:** `media/assets`
- **Focus:** Applied accessibility & link audit review covering posters, thumbs & cache versioning.

### Posters, thumbs & cache versioning (deployment reference)

- **Date:** 2026-12-14
- **Area:** `media/assets`
- **Focus:** Applied deployment reference review covering posters, thumbs & cache versioning.

### Static hosting & path integrity (layout review log)

- **Date:** 2026-12-22
- **Area:** `deploy/pages`
- **Focus:** Applied layout review log review covering static hosting & path integrity.

### Overflow-safe CSS Grid layouts (design-token consistency)

- **Date:** 2026-12-22
- **Area:** `css/grid`
- **Focus:** Applied design-token consistency review covering overflow-safe css grid layouts.

### Reduced motion & GPU layers (debugging notes)

- **Date:** 2026-12-22
- **Area:** `css/motion`
- **Focus:** Applied debugging notes review covering reduced motion & gpu layers.

### Posters, thumbs & cache versioning (implementation notes)

- **Date:** 2026-12-22
- **Area:** `media/assets`
- **Focus:** Applied implementation notes review covering posters, thumbs & cache versioning.

### HTTP 206 streaming & single decoder (accessibility & link audit)

- **Date:** 2026-12-22
- **Area:** `media/video`
- **Focus:** Applied accessibility & link audit review covering http 206 streaming & single decoder.

### Overflow-safe CSS Grid layouts (key takeaways)

- **Date:** 2026-12-22
- **Area:** `css/grid`
- **Focus:** Applied key takeaways review covering overflow-safe css grid layouts.

### Canonical, OG & JSON-LD metadata (accessibility & link audit)

- **Date:** 2026-12-22
- **Area:** `html/seo`
- **Focus:** Applied accessibility & link audit review covering canonical, og & json-ld metadata.

### Landmarks, contrast & focus rings (layout review log)

- **Date:** 2026-12-22
- **Area:** `html/aria`
- **Focus:** Applied layout review log review covering landmarks, contrast & focus rings.

### Canonical, OG & JSON-LD metadata (layout review log)

- **Date:** 2026-12-26
- **Area:** `html/seo`
- **Focus:** Applied layout review log review covering canonical, og & json-ld metadata.


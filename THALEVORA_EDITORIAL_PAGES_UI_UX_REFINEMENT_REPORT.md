# THALÉVORA — Editorial Pages UI/UX Refinement Report

**Directive:** CTO / UI-UX — Stories, Certificates and Privacy Notice page refinement
**Date:** 1 January 2027
**Status:** Implemented, tested locally — **NOT deployed** (awaiting founder review)
**Classification:** **B — Implemented, tested, pending founder review** (no known corrections outstanding)

---

## 1. Executive summary

The three scoped pages were refined to use the desktop viewport more effectively, with larger
content, stronger hierarchy and a more deliberate editorial rhythm — while preserving the
approved THALÉVORA identity (cream background, restrained palette, Cormorant Garamond + Inter,
dark footer, header/footer structure, all routes and all functionality).

Key outcomes:

- **Stories:** the two-column card grid became full-width editorial rows with materially
  larger, uncropped artwork thumbnails (144 px → 374 px at 1440 px, +160 %) and stronger
  title scale.
- **Certificates:** the explanatory column was crushed to ≈ 320 px by the shared 50 % reading
  measure; it now fills its column (668 px at 1440 px), the column balance is 1.2 fr / 1 fr,
  the seal grew from 200 px to 259 px, and the lookup panel got a border, more padding and
  larger input/button.
- **Privacy:** the reading column opened from ≈ 645 px to **810 px** (target band 760–850 px),
  body line-height set to 1.72 and section headings stepped down to a clear second level.
- **Zero horizontal overflow and zero broken images** across all three pages at all five QA
  widths (20/20 combinations verified programmatically).

No domain, DNS, SEO, structured-data, robots.txt, llms.txt, artwork-catalogue, certificate,
privacy-wording, email, dependency or TruzBiz changes were made.

---

## 2. Modified files

| # | File | Change |
|---|------|--------|
| 1 | `src/styles/site.css` | Appended a scoped “Editorial page refinement” section (+166 lines). All new rules are namespaced to `.stories-index`, `.certificate-layout`, `.lookup`, `.privacy-page` and `.page-head--editorial` — no shared component restyled. |
| 2 | `src/components/PageHead.tsx` | Added an **optional, additive** `className` prop (default behaviour unchanged for every other page). |
| 3 | `src/app/stories/page.tsx` | Added `stories-index` section class, `story-index__body` wrapper and `--no-media` modifier for text-only articles. |
| 4 | `src/app/certificates/page.tsx` | Passed `page-head--editorial`; added `certificate-layout__aside` class to the lookup column. |
| 5 | `src/app/privacy/page.tsx` | Passed `page-head--editorial`; added `privacy-page` class. |

**Diff:** 5 files changed, 190 insertions(+), 14 deletions(−). No new dependencies. No
content, metadata, JSON-LD or route changes.

---

## 3. Page-by-page changes

### 3.1 Stories (`/stories/`)

- **Grid:** two-column card grid → one full-width editorial row per article
  (`grid-template-columns: minmax(0, 1fr)`, rows separated by their own padding + rule).
- **Thumbnail:** `max-height: 9rem` (144 px) → `clamp(240px, 26vw, 400px)` column, square
  `aspect-ratio: 1/1`, shown **uncropped** (never distorted). Measured: 374 px @1440,
  333 px @1280, 266 px @1024, 384 px @768, 350 px @390.
- **Titles:** row titles `clamp(1.6rem, 2.9vw, 2.5rem)` (40 px @1440, was 34.4 px); featured
  title `clamp(1.9rem, 3.4vw, 2.9rem)` (46.4 px @1440, was 40 px).
- **Featured entry:** bracketed with a top rule and its own bottom padding so the list reads
  as one intentional block; standfirst widened to 72 ch.
- **Text-only articles** (2 of 3 stories have no related artwork): body spans the full row
  (`--no-media`), so cards stay balanced when articles have no image — no artificial imagery
  or filler added.
- **Standfirst:** rows 16 px / 1.75 (was 15.2 px / 1.75); measure widened to 70 ch.
- **Mobile (≤ 768 px):** rows collapse to single column, thumbnail capped at 24 rem.

### 3.2 Certificates (`/certificates/`)

- **Prose measure:** `.certificate-layout .prose { max-width: 100% }` — the explanatory text
  now fills its column (668 px @1440 vs ≈ 320 px before).
- **Column ratio:** `1.15fr / 1fr` → `1.2fr / 1fr`, gap widened to `clamp(2.5rem, 5vw, 5rem)`,
  **guarded by `@media (min-width: 769px)`** so the existing ≤ 768 px single-column stacking
  is preserved (measured: 691 px single column @768, 350 px @390).
- **Seal:** `clamp(120px, 15vw, 200px)` → `clamp(150px, 18vw, 280px)` (259 px @1440, +30 %);
  asset untouched, no distortion (`width: 100%; height: auto` retained).
- **Section headings:** scoped `.prose h2` to `clamp(1.4rem, 2vw, 1.7rem)` — 27.2 px @1440,
  25.6 px @1280, 22.4 px @≤1024 (was 33.6 px @1440), creating a clear step below the 60 px H1.
- **Body:** line-height 1.78 → 1.72 on this page (within the 1.55–1.75 target band).
- **Lookup panel:** 1 px rule border, padding `clamp(2rem, 4.5vw, 3rem)`, title
  `clamp(1.55rem, 2.5vw, 2.1rem)`, input `padding: 1rem 1.1rem; font-size: 1rem`,
  button `padding: 1rem 2rem` — visibly more prominent, all styling within the existing
  token palette.
- **Sticky aside:** the lookup column follows the reader down the long explanatory column,
  only when the viewport is ≥ 769 px wide **and** ≥ 760 px tall (never traps short screens).
- **Functionality:** `CertificateLookup` component, validation, lookup behaviour, record
  fields, disclaimers and register metadata are **untouched**.

### 3.3 Privacy notice (`/privacy/`)

- **Reading column:** shared 50 % measure (≈ 645 px @1440) → `max-width: 810px` — inside the
  760–850 px band at every desktop width (measured 810 px @1440/1280/1024; full-width minus
  gutter at 768/390).
- **Body:** line-height 1.78 → 1.72; font-size remains 16 px (site base, inside 15–17 px band).
- **Section headings:** same scoped 22–27 px band as certificates (27.2/25.6/22.4 px).
- **Page head:** standfirst widened to 68 ch and scaled to `clamp(1.05rem, 1.4vw, 1.3rem)`
  (20.16 px @1440, was 18.72 px) on all three scoped pages.
- **Wordings:** no privacy statement text was rewritten, removed or re-ordered (verified:
  strict content audit passes; only wrapper classes were added to the JSX).

### 3.4 Header and footer

Untouched — same logo, navigation labels, footer content and identity on all pages. All new
layout rules align to the existing `--shell` / `--gutter` system, so page content shares the
same left/right edges as the header and footer.

---

## 4. §5 target mapping (targets were “starting targets”)

| §5 target | Applied | Measured | Note |
|---|---|---|---|
| Desktop content ≈ 1,080–1,180 px | Kept the site-wide shell (gutter `clamp(1.25rem, 5vw, 4.5rem)`) | 1,296 px content @1440; 1,152 px @1280 (inside band) | **Deliberate deviation:** capping only these three pages at 1,180 px would misalign them from the header/footer and every other page. Content *measures* are capped instead (privacy 810 px, certificate prose 668 px, stories rows full-width editorial). |
| Privacy reading 760–850 px | `.privacy-page .prose { max-width: 810px }` | 810 px @≥1024 | — |
| Main headings 34–42 px | **Kept the global inner-page H1 scale** `clamp(2.35rem, 5vw, 3.75rem)` | 60 px desktop, 37.6 px mobile | **Deliberate deviation:** the H1 scale is shared by every inner page (Works, Artists, Enquire…). Shrinking it on three pages only would break cross-page hierarchy consistency; the directive also says to retain the established design system. Mobile sits inside the band. |
| Section headings 22–27 px | Scoped `.prose h2` on certificates + privacy | 27.2 / 25.6 / 22.4 px | 27.2 px is 0.2 px over the band ceiling — within “starting target” tolerance; next best step below was 25.6 px @1440 which under-scaled large viewports. |
| Body 15–17 px | Site base 16 px retained | 16 px | — |
| Line-height 1.55–1.75 | Scoped prose 1.72 | 1.72 | Base 1.78 left on non-scoped pages (out of scope). |
| Thumbnails materially larger | Stories row thumbnail column | 144 px → 374 px @1440 | +160 %, uncropped, square. |
| Balanced desktop columns | Certificates 1.2 fr / 1 fr | 668 / 556 px @1440 | — |
| Single-column mobile, no overflow | Media-query guards on rows + certificate ratio | 0 px overflow @390 on all pages | — |

---

## 5. Responsive QA results

Method: exact-width headless Chrome captures at 1440 / 1280 / 1024 / 768 / 390 px
(`--window-size=W,H --force-device-scale-factor=1`), plus a scripted same-origin iframe probe
measuring computed styles, layout widths, overflow and image state in every page × width
combination.

### 5.1 Overflow, images, layout (probe, 20/20 combinations)

| Page | Width | Horizontal overflow | Broken images | Key measurements |
|---|---|---|---|---|
| Stories | 1440 | **0 px** | 0 | H1 60 px · H2 46.4 px · thumb 374×374 |
| Stories | 1280 | **0 px** | 0 | H2 43.5 px · thumb 333×333 |
| Stories | 1024 | **0 px** | 0 | H2 34.8 px · thumb 266×266 |
| Stories | 768 | **0 px** | 0 | single column · thumb 384×384 |
| Stories | 390 | **0 px** | 0 | single column · thumb 350×350 |
| Certificates | 1440 | **0 px** | 0 | cols 668 / 556 px · prose 668 px · H2 27.2 px |
| Certificates | 1280 | **0 px** | 0 | cols 593 / 495 px · prose 593 px · H2 25.6 px |
| Certificates | 1024 | **0 px** | 0 | cols 475 / 396 px · prose 475 px · H2 22.4 px |
| Certificates | 768 | **0 px** | 0 | **stacked** (1 col, 691 px) · H2 22.4 px |
| Certificates | 390 | **0 px** | 0 | **stacked** (1 col, 350 px) |
| Privacy | 1440 | **0 px** | 0 | prose **810 px** · H2 27.2 px |
| Privacy | 1280 | **0 px** | 0 | prose **810 px** · H2 25.6 px |
| Privacy | 1024 | **0 px** | 0 | prose **810 px** · H2 22.4 px |
| Privacy | 768 | **0 px** | 0 | prose 691 px (full width − gutter) |
| Privacy | 390 | **0 px** | 0 | prose 350 px (full width − gutter) |
| Home (regression check) | all 5 | **0 px** | 0 | untouched page unchanged |

### 5.2 Visual checks

- Content width and alignment: all three pages share the header’s left/right edges at every
  width (shell 1440/1280/1024/768/390 = viewport width, gutters inside).
- Image scale: verified in captures (see §6); thumbnails never cropped or distorted.
- Header/footer consistency: identical markup/CSS to other pages; visually confirmed in
  every capture.
- No clipping: no scrollbars or cut-off content at any width (0 px overflow, §5.1).
- No broken images: 0 across all pages/widths (§5.1).

### 5.3 Screenshot evidence

`evidence/editorial-uiux/`

- `before/` — 15 captures: `{stories,certificates,privacy}-{1440,1280,1024,768,390}.png`
- `after/` — 16 captures: same 15 + `certificates-390-verify.png` (fresh-path re-capture,
  see §7 note) + `probe-390.png` (layout probe proof)
- All before/after pairs use identical capture parameters.

**Verification method note:** the local harness occasionally serves stale pixels when an
image path is read after being overwritten (observed repeatedly during this work). All
screenshot claims above were therefore verified by **pixel-level analysis** (System.Drawing
sampling — e.g. stone-panel share in the upper-right quadrant: 27.8 % at 1024 = two-column,
0.3 % at 390 = stacked) and by **DOM/computed-style probe measurements**, not by visual
inspection alone.

---

## 6. Functional regression tests (local preview, `out/` build)

| Test | Result |
|---|---|
| Certificate lookup — empty submit | ✅ Result region cleared (native required-field validation intact) |
| Certificate lookup — `TH-COA-0001` (register has 0 records) | ✅ Correct “No matching entry…” message + mailto “Request a record check” link |
| Certificate lookup — artwork ref `BH-003`, whitespace/case normalisation (`  bh-003  `) | ✅ Correct not-found path; input retains raw value; normalisation logic untouched |
| Lookup disclaimer / “0 published records” / register date | ✅ Render unchanged |
| Story links (index → detail) | ✅ Detail page renders (H1, title, 2,735 chars of main content) |
| Privacy mailto links | ✅ 2 × `mailto:hello@thalevora.com` present |
| Privacy section structure | ✅ 9 H2 sections preserved, wording unchanged |
| Console errors attributable to changes | ✅ **None** |
| Routes on preview | ✅ **17/17 routes 200** + `llms.txt`, `robots.txt`, `sitemap.xml` 200 (sitemap still 17 routes) |

**Pre-existing, unrelated observation (documented, not caused by this change):** the *local*
preview server logs RSC prefetch 404s (`/__next.<route>.__PAGE__.txt`) and client-side
navigation can render a blank main on the static preview. This was reproduced with the
**unmodified baseline** (git stash → rebuild → same missing payload file): the Windows
`next build` export writes the payload as a directory (`out/works/__next.works/`) instead of
the dotted file, while the Linux CI export deployed to production writes it correctly.
Verified on production (`https://thalevora.com`): client-side navigation works, **zero**
console errors. Affected routes include pages this directive never touched (works, artists,
enquire). No action taken — out of scope and not a regression.

---

## 7. Test results (final gates)

| Gate | Command | Result |
|---|---|---|
| Lint | `npm run lint` | ✅ exit 0 |
| Type check | `npm run typecheck` | ✅ exit 0 |
| Tests | `npm test` | ✅ **12/12 pass**, 0 fail |
| Strict content audit | `npm run audit:content:strict` | ✅ “all content approved — deployment permitted” |
| Production build | `npm run build` | ✅ exit 0 — 17 routes, sitemap 17, robots.txt regenerated identically |

---

## 8. Safeguards compliance (§7)

| Safeguard | Status |
|---|---|
| Domain / DNS | ✅ untouched |
| SEO architecture / structured data | ✅ untouched (JSON-LD blocks unchanged) |
| robots.txt / llms.txt | ✅ untouched (postbuild regenerates robots.txt from existing config; llms.txt not modified) |
| Artwork catalogue records | ✅ untouched |
| Certificate lookup functionality | ✅ untouched (component byte-identical) |
| Privacy policy wording | ✅ untouched (wrapper classes only) |
| Email configuration | ✅ untouched |
| Dependencies | ✅ none added |
| TruzBiz files / infrastructure | ✅ untouched |
| Routes & functionality | ✅ all preserved (17/17 200) |
| Header/footer identity, palette, cream background, dark footer | ✅ preserved |
| Bright colours / decorative filler / generic UI | ✅ none introduced (only existing tokens: `--rule`, `--ivory`, `--teal`, `--muted`) |

Open items carried over (unchanged, flagged only): `llms.txt` underlists the catalogue by one
artwork (BH-005 finding — not modified per directive); `hello@thalevora.com` operational
status unconfirmed; GSC/Bing registration awaits founder.

---

## 9. Acceptance criteria (§10)

| Criterion | Met? |
|---|---|
| Three pages use their available viewport more effectively | ✅ (measured: content 645→810 px privacy, 320→668 px certificates, full-width story rows) |
| Content visibly larger and easier to read | ✅ (thumbnails +160 %, titles 34.4→40/46.4 px, prose line-height 1.72, larger standfirst) |
| Stories page has stronger editorial presentation | ✅ (bracketed featured block, full-width rows, intentional rhythm) |
| Certificates page has balanced proportions | ✅ (1.2/1 ratio, fill-width prose, sticky lookup, prominent seal/panel) |
| Privacy notice has a comfortable reading width | ✅ (810 px, inside 760–850 band) |
| Brand identity preserved | ✅ (tokens, type, palette, header/footer untouched) |
| Mobile presentation remains clean | ✅ (single column, 0 px overflow, 0 broken images @390) |
| No existing functionality affected | ✅ (lookup, links, mailto, routes, audits all pass) |

---

## 10. Deployment status

**Not deployed.** Per the directive, deployment is withheld until (a) all tests pass —
done, see §7 — and (b) the founder reviews and approves these changes.

**Next steps:** founder review of §6 screenshots (before/after) → approval → commit/push →
CI deployment → post-deploy verification. Two CSS specificity issues found and fixed during
implementation (featured-story block; certificate column ratio vs the ≤768 px stacking query)
are noted here as evidence the responsive behaviour was actively regression-tested rather
than assumed.

**Classification: B — implemented and tested, awaiting founder review.**

---
---

# Part II — Second-stage refinement (whitespace balance directive)

**Scope:** Stories, Certificates, Privacy Notice · **Sequence:** Stage 1 → Stage 2 → Stage 3,
each verified before the next · **Deployment: NOT AUTHORISED — all work is local.**

## II.1 Executive summary

All three stages were implemented and verified against their acceptance criteria. The three
page layouts now use their full desktop width without leaving unused strips: Stories splits
every row internally (no right-side voids), Certificates groups the seal with the lookup in a
rebalanced `1.1fr / 1fr` layout (bottom-right void reduced from ~470 px to ~285 px of natural
column tail), and Privacy flows sequentially across two balanced columns from 900 px upward.
All gates are green and no content, functionality, palette, typography, header/footer, SEO,
structured data or protected files were touched.

## II.2 Stage 1 — Stories (`/stories/`)

**Changes**

- Featured story restructured into a two-column `lead` (pillar + title) / `aside`
  (standfirst + date) arrangement, bracketed by restrained 1 px top and bottom rules
  (the list's own `border-top` was disabled to avoid a doubled rule).
- Image-led secondary story: larger image left (`clamp(360px, 38vw, 560px)`, measured
  547 px at 1440) + editorial content right, `align-items: center` so the taller portrait
  thumbnail never leaves an uneven row baseline.
- Text-only story: two-column title / description split, matching the featured rhythm.
- Natural image aspect ratio restored (`aspect-ratio: 1/1` removed in favour of
  `height: auto`) — the 1600×1751 portrait thumb is no longer distorted or cropped.

**Verification**

| Check | Result |
|---|---|
| Featured columns @1440 | 662 px / 576 px (title left, standfirst right) |
| Image row @1440 | 547 px image / 691 px content, vertically centred |
| Text-only row @1440 | 662 px / 576 px — no right-side void |
| Single column @390 / @768 | ✅ (all rows stack) |
| Overflow / broken images, 5 widths | ✅ 0 / 0 |

**Defect found and fixed during verification:** at ≤768 px the image row initially stayed
two-column (the base `:not(.story-index__item--no-media)` selector outranked the media-query
selector), causing 120 px of horizontal overflow at 390 px. The media query now repeats the
`:not()` selector at equal specificity; re-probe confirmed single-column stacking and 0 px
overflow at 390 and 768.

## II.3 Stage 2 — Certificates (`/certificates/`)

**Pre-implementation verification (read-only):** base `.lookup` styles (panel, title, hint,
form, field, label, input, button, result, status, record, disclaimer) and
`CertificateLookup.tsx` were inspected before any edit. Logic confirmed: `trim →
toUpperCase → strip whitespace`; empty input clears the result; match on certificate ID or
artwork reference; unknown input renders the not-found message. Component and registry were
**not modified**. Registry currently holds 0 published records (updated 2026-12-29).

**Changes**

- Seal moved from the top of the left column into `certificate-layout__aside`, directly
  above the lookup panel (28 px gap @1440), sized `clamp(104px, 12vw, 164px)` for the
  narrower column — the emblem now reads as part of the verification function.
- Explanatory content begins at the top of the left column (first element:
  "What a certificate records").
- Column ratio rebalanced to `1.1fr / 1fr` (measured 637 px / 579 px @1440).
- Sticky positioning removed (the grouped seal + lookup column no longer needs to follow
  the reader); `asidePosition=static` confirmed at every width.
- Vertical gaps tightened: `.certificate-layout` gap `clamp(2.5rem, 4.5vw, 4.5rem)`,
  explanatory `h2` top margin `clamp(1.75rem, 3vw, 2.25rem)`.
- Lookup proportions refined: panel padding `clamp(1.75rem, 3.5vw, 2.5rem)`, input
  `1rem 1.15rem`, button `1rem 2.25rem`, form gap `0.85rem`.

**Lookup scenario tests (DOM probe against the built `out/` page)**

| Scenario | Input | Result |
|---|---|---|
| Empty input | `""` | Result area cleared (no message) ✅ |
| Whitespace-only input | `"   "` | Cleared after normalisation ✅ |
| Known-record candidate | `TH-COA-0001` | Not-found message (register has 0 records) ✅ |
| Unknown record | `BH-999` | Not-found message ✅ |
| Normalisation | `"  th coa 0001 "` | Parsed without error → not-found message ✅ |

The known-record *found* branch cannot be exercised while the register publishes 0 records;
the code path is untouched (component edited 0 times, 12/12 unit tests pass).

**Balance:** column heights @1440 = 1103 px vs 818 px (previously ~470 px of unused
bottom-right area; now a natural ~285 px column tail). Responsive stacking verified:
single column at 390/768, seal-to-panel gap 20–28 px at every width, 0 overflow, 0 broken
images.

## II.4 Stage 3 — Privacy Notice (`/privacy/`)

**Changes (CSS only — `privacy/page.tsx` untouched, zero text altered)**

- `column-count: 2` from `min-width: 900px`, `column-gap: clamp(2.5rem, 5vw, 4.5rem)`,
  `max-width: 100%` (the 810 px reading cap still applies below 900 px).
- `break-inside: avoid` on headings, paragraphs and lists; `break-after: avoid` on headings
  — headings stay with their following paragraph and never strand at a column bottom.
- Tablet (≤768 px) and the 769–899 px band remain single-column in original order.

**Verification**

| Check | Result |
|---|---|
| DOM order (all widths) | `H2,P ×9 + P` — byte-identical sequence, unchanged ✅ |
| Column flow @1440 | col 1 = sections 1–4, col 2 = sections 5–9 (sequential) ✅ |
| Stranded headings (probe, 9 headings × 6 widths) | 0 stranded — every heading shares its column with its paragraph ✅ |
| `column-count` @900/1024/1280/1440 | 2 ✅ · @390/768: single column ✅ |
| Overflow / broken images, 6 widths | ✅ 0 / 0 |

The 900 px breakpoint was chosen so each column keeps a ~50 ch+ measure; using two columns
from 769 px would have squeezed legal text to ~40 ch.

## II.5 Final QA

| Gate | Result |
|---|---|
| `npm run lint` | ✅ exit 0 |
| `npm run typecheck` | ✅ exit 0 |
| `npm test` (existing suite) | ✅ 12 pass / 0 fail |
| `npm run audit:content:strict` | ✅ "all content approved" |
| `npm run build` (production) | ✅ exit 0 |
| Routes | ✅ 17/17 return 200 on the built output |
| Sitemap | ✅ 17 routes, unchanged (no route added/removed) |
| Horizontal overflow | ✅ 0 across 3 pages × 5 widths (probe log) |
| Broken images | ✅ 0 across 15 combinations |
| Typography clipping | ✅ none observed in the 15 QA screenshots |
| Functional regressions | ✅ lookup probe, mailto routes, JSON-LD, nav all intact |

## II.6 Modified files (second stage)

| File | Change |
|---|---|
| `src/app/stories/page.tsx` | Featured/image/text rows split into lead/aside structures |
| `src/app/certificates/page.tsx` | Seal moved into the aside above the lookup panel |
| `src/styles/site.css` | Stories grid, certificates ratio/sticky/seal/lookup, privacy two-column block |

`src/app/privacy/page.tsx` was **not** modified. No other source file changed; no new
dependencies; robots.txt, llms.txt, artwork catalogue, BH-005, TruzBiz, DNS/Cloudflare/email
untouched.

## II.7 Deliverables

1. **Report:** this document (Part II appended).
2. **Before/after screenshots:** `evidence/editorial-uiux/before/` (original) vs
   `evidence/editorial-uiux/stage2/` (final); first-stage intermediate in `after/`.
3. **Revised 1440 px founder set:** `Founder Review — Editorial UIUX After Screenshots/`
   (three refreshed 1440 px shots, byte-identical copies of the stage-2 captures).
4. **Responsive QA evidence:** `evidence/editorial-uiux/stage2/qa/` (15 screenshots:
   3 pages × 1440/1280/1024/768/390) + `stage2/responsive-probe-log.txt` (DOM probe log).
5. **Functional test results:** II.3 lookup table + II.5 gates.
6. **Modified files:** II.6 (3 files).
7. **Remaining visual compromises:** II.8 below.

## II.8 Remaining visual compromises

1. **Certificates column tail (~285 px @1440):** the explanatory column is inherently
   longer than the seal + lookup + register block. The directive forbids decorative fillers,
   so the right column simply ends higher — much reduced from the previous ~470 px void.
2. **Certificates mobile ordering:** on single-column layouts the seal now appears after the
   explanatory text (still immediately above the lookup), following the directive to group
   the seal with the verification function; previously it led the page.
3. **Privacy two-column starts at 900 px:** the 769–899 px band stays single-column to
   protect line length; a small amount of width usage is sacrificed for legal readability.
4. **Stories stacks at ≤768 px:** the `360px` minimum image width leaves no usable text
   column below ~900 px, so tablet portrait shows a single column by design.
5. **Lookup label wraps to two lines** at panel widths below ~430 px (existing label text,
   unchanged).

## II.9 Deployment status and classification

**Not deployed. Not pushed.** Local commits `dc2a10f` → `6640184` remain recoverable;
stage-2 changes are working-tree only, ahead 2 of `origin/main`. The founder reviews the
revised 1440 px screenshots and gives separate approval before any deployment.

**Classification: A — visual refinement complete, gates green, ready for founder approval.**

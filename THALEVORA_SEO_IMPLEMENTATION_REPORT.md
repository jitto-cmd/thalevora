# THALÉVORA — SEO Implementation Report

**Directive:** Global Search Visibility & AI Discoverability Programme — Stages 2–5 (implementation)
**Date:** 1 January 2027
**Canonical domain:** https://thalevora.com
**Deployment:** GitHub Pages via GitHub Actions — all gates green, both runs successful

---

## 1. Summary

All technical SEO defects identified in the audit were fixed and all required structured data
was implemented. The site now carries complete, rendering entity data for the brand, the site,
each page, the artist and every artwork; every meta description is within crawlable length;
the two broken internal links are fixed; and brand/artist entity separation is enforced in both
markup and structured data. `llms.txt` was added (Stage 6, reported in the AI discoverability
report). **No approved content, artwork record, title, ID or design element was altered.**

---

## 2. Changes implemented

### 2.1 Stage Three — Brand entity: THALÉVORA

| Change | Detail |
|---|---|
| `Organization` (kept, verified) | name, alternateName `THALEVORA`, url, logo, slogan, description, email — unchanged, renders on every page |
| `WebSite` (**new**) | name, alternateName, url, `BRAND_DESCRIPTION`, `inLanguage`, publisher → Organization. Renders on every page alongside Organization |
| `WebPage` (**new**) | per-page name/description/absolute url, `isPartOf` → WebSite, `about` → Organization — on all 16 pages |
| `BreadcrumbList` (**new**) | Home → section → page trails with absolute URLs — on all 16 pages |
| Brand description constant (**new**) | `BRAND_DESCRIPTION`: *"THALÉVORA is a contemporary art house presenting luxury contemporary fine art and curated collections, with its initial market in Bahrain and international reach."* (162 chars) — factual per directive §4; used for homepage/default meta description, OG/Twitter defaults and `WebSite.description` |
| Identity consistency | THALÉVORA / THALEVORA / tagline / `https://thalevora.com` identical across metadata, structured data and `llms.txt` |

No physical address, gallery, exhibition, partnership, credential or legal status is asserted
anywhere. The Organization node retains its existing comment: brand/creative imprint, not an
incorporated company or registered gallery.

### 2.2 Stage Four — Artist entity: J. VEYRA

| Change | Detail |
|---|---|
| `Person` (**new**, on `/artists/j-veyra/`) | name `J.VEYRA`, alternateName `J. Veyra`, bio, absolute url, image, `jobTitle` = approved role, `homeLocation` = Bahrain (mirrors "based in"; **`nationality` deliberately omitted**, no legal identity fields) |
| `ProfilePage` (**new**) | artist profile URL with `mainEntity` → Person, `isPartOf` → WebSite |
| Work ↔ artist relationships | J. VEYRA's two artwork pages: `VisualArtwork.creator` is a **Person with URL** → the artist profile. House works: creator is the **Organization** (THALÉVORA) with URL — never J. VEYRA |
| Entity separation enforced | Artwork byline and card artist credits link to the artist profile **only when an approved artist record matches the credit**; THALÉVORA house credits render as plain text (previously every work linked to `/artists/j-veyra/`, and cards slugified the credit into a 404) |
| No merging | No similarly-named artists exist in any index (audit §2.2); no `sameAs` to third parties was invented; no private legal identity published |

### 2.3 Stage Five — Artwork search optimization

For each of the 5 published artworks:

- **Unique page title** (preserved): `Title` for house works, `Title — J. VEYRA` for artist
  works (root template appends the brand once; no duplicated suffix).
- **Unique meta description** now 70–170 chars (was 104–640): trimmed at sentence boundaries
  from the approved statement — the full statement still renders on the page.
- **Canonical URL** absolute with trailing slash — verified per page.
- **`VisualArtwork` structured data now actually renders** (the previous `jsonLd` key inside
  `generateMetadata` was dead code the Next.js Metadata API ignores): `name`, `identifier`
  (artwork ID preserved), `creator`, `artMedium`, `description`, absolute `image`, absolute
  `url`, `copyrightNotice`. **No `dateCreated` is emitted** because every record's `year` is
  `null` — no year or date was invented.
- **Image alt text** verified present on all artwork images (unchanged).
- **Internal links**: artwork → artist (only where an artist record exists) and artwork →
  collection eyebrow (existing), plus new `BreadcrumbList` Works → artwork.
- IDs, approved titles, metadata, credits and content status: **unchanged** (content audit
  strict gate passes with 9/9 approved).

### 2.4 Stage Two fixes (implementation side)

- Meta descriptions fixed on 5 pages (homepage, JV-002, JV-003, 2 stories) — see audit §4.2.
- Broken artist links fixed: `/artists/thalévora` 404 and `/artists/j-veyra` 301 → all 21
  internal links now return 200.
- Default/OG/Twitter meta description on the root layout switched from the 351-char
  positioning statement to `BRAND_DESCRIPTION` (the positioning statement remains in the
  Organization node where length is harmless).

### 2.5 Structured data rendering mechanism

Structured data is rendered via a new `JsonLd` component (native `<script
type="application/ld+json">`), per this Next.js version's own JSON-LD guide
(`node_modules/next/dist/docs/app/guides/json-ld.md`), including its recommendation to replace the character `<` with its unicode escape sequence to prevent breakout. The guide also confirms a native script tag — not
`next/script` — is correct for structured data.

**Per-page structured data matrix (verified in production HTML and live DOM):**

| Page type | Nodes |
|---|---|
| All 16 pages | `Organization`, `WebSite`, `WebPage`, `BreadcrumbList` |
| `/artists/j-veyra/` | + `Person`, `ProfilePage` |
| 5 artwork pages | + `VisualArtwork` |
| 3 story pages | + `Article` (pre-existing, unchanged) |

---

## 3. Files modified

| File | Change |
|---|---|
| `src/lib/jsonld.ts` | **New** — `breadcrumbJsonLd`, `webSiteJsonLd`, `webPageJsonLd`, `personJsonLd`, `profilePageJsonLd`, `visualArtworkJsonLd` (factual-only builders) |
| `src/components/JsonLd.tsx` | **New** — JSON-LD script component with `<` escaping |
| `src/lib/meta.ts` | Added `BRAND_DESCRIPTION` and `metaDescription()` (sentence-boundary trimming) |
| `src/lib/content.ts` | Added `artistByCredit()` — matches credits to approved artist records only |
| `src/app/layout.tsx` | WebSite node added to site-wide JSON-LD; default/OG/Twitter description → `BRAND_DESCRIPTION`; renders via `JsonLd` |
| `src/app/page.tsx` | Homepage description → `BRAND_DESCRIPTION`; + WebPage, BreadcrumbList |
| `src/app/works/page.tsx`, `src/app/stories/page.tsx`, `src/app/artists/page.tsx`, `src/app/certificates/page.tsx`, `src/app/enquire/page.tsx`, `src/app/privacy/page.tsx` | + WebPage, BreadcrumbList each |
| `src/app/works/[slug]/page.tsx` | Removed dead `jsonLd` from `generateMetadata`; VisualArtwork + BreadcrumbList render in the page; meta description trimmed; byline links only to matched artist records (internal, same-tab) |
| `src/app/artists/[slug]/page.tsx` | + Person, ProfilePage, BreadcrumbList |
| `src/app/stories/[slug]/page.tsx` | + BreadcrumbList alongside Article; meta description trimmed |
| `src/components/ArtworkCard.tsx` | Artist credit resolves via `artistByCredit()` — approved record → internal link with trailing slash; otherwise plain text (fixes the 404 and the entity conflation) |
| `src/styles/site.css` | `span.work-detail__artist` — no link affordance for plain-text house credits (visual parity only) |
| `public/llms.txt` | **New** — Stage 6 supplementary AI file |
| `evidence/search-visibility/*` | **New** — 15 evidence files (screenshots, audit logs, CWV, JSON-LD dumps) |

**Not modified:** all `src/content/*.json` (approved records), `scripts/generate-sitemap.mjs`,
robots.txt policy, GitHub Actions workflows, domain/HTTPS/DNS configuration, TruzBiz
infrastructure, design system (one span-only CSS rule), certificate functionality.

---

## 4. Validation

### 4.1 Technical gates (all pass, locally and in CI)

| Gate | Result |
|---|---|
| `npm run lint` (eslint) | ✅ 0 errors |
| `npm run typecheck` (tsc) | ✅ 0 errors |
| `npm test` (12 tests) | ✅ 12/12 pass |
| `npm run audit:content:strict` | ✅ 9/9 records approved — "deployment permitted" |
| `npm run build` + postbuild sitemap | ✅ 18 static pages, `sitemap.xml` 16 routes, `robots.txt` written |
| Export verification script | ✅ 16/16 pages: correct canonical, `index, follow`, descriptions 70–170, JSON-LD parses with expected types, `llms.txt` present |
| GitHub Actions (run `53103615131`) | ✅ checks + deploy success (commit `1eb544f`) |
| GitHub Actions (run `53104305372`) | ✅ checks + deploy success (commit `95c22e3`) |

### 4.2 Structured data validation

- **Internal:** every JSON-LD node in the static export parses as JSON, carries
  `@context: https://schema.org`, and contains the expected `@type` set per page (Stage 9
  check 6 — PASS). Live-DOM dump saved in `evidence/search-visibility/jsonld-dom-dump.txt`.
- **External (founder can run in one click, no account needed):**
  - Google Rich Results Test — `https://search.google.com/test/rich-results` (enter
    `https://thalevora.com/`, an artwork URL and `/artists/j-veyra/`)
  - Schema Markup Validator — `https://validator.schema.org/`
  - Note: `VisualArtwork` and `ProfilePage` are not Google *rich-result* types; they are
    valid Schema.org types used for entity understanding by search and AI systems. Expect
    "no rich result eligible" where applicable — that is not an error.

### 4.3 Post-deployment production verification

Stage 9 acceptance against live production: **8/8 scriptable checks PASS**
(`evidence/search-visibility/stage9-results.txt`), including: 16/16 200s, 16/16 canonicals,
no noindex, sitemap = routes exactly, 21/21 internal links 200, JSON-LD types correct
everywhere, brand/artist separation verified in markup and creator nodes, 5 artwork pages
independently discoverable (unique titles, valid descriptions, VisualArtwork each).

---

## 5. Explicit non-changes (safeguards honoured)

- **No redesign** — only metadata, structured data, link targets and one span CSS rule.
- **Approved content untouched** — no title, story, bio, statement, ID or status edited; the
  two over-long story titles were left as approved (documented in audit §4.2).
- **No invented facts** — no artwork year/date (all `year: null` → omitted), no address, no
  exhibitions, no partnerships, no nationality, no legal identity, no social URLs.
- **robots.txt policy unchanged** — Stage 6 evaluation and recommendation deferred to founder
  approval (see AI discoverability report).
- **No claims of search-engine verification** — GSC/Bing registration awaits founder action.
- Deployment only after required checks, via the founder-approved GitHub Actions process.

---

## 6. Outstanding

- Founder actions (GSC/Bing registration, Instagram confirmation, crawler policy decision):
  listed in `THALEVORA_SEARCH_INDEXING_REGISTER.md` §5.
- External structured-data validator clicks (optional, §4.2).
- Re-test Bing/DuckDuckGo/Yahoo from a normal browser after registration (bot-facing results
  were unstable during this audit).

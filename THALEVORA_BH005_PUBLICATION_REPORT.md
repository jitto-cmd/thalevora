# THALÉVORA — BH-005 Website Publication Report

**Directive:** CTO Directive — BH-005 "The Courtyard of Memories" website publication
**Date:** 1 January 2027
**Classification:** **A — PUBLISHED AND VERIFIED**

---

## 1. Summary

BH-005 — *The Courtyard of Memories* — is live on https://thalevora.com as the fifth artwork of the Bahrain – Island of Pearls Heritage Collection. The catalogue, artwork page, image assets and sitemap were updated under the existing architecture with no design, policy or entity changes. All gates passed before deployment, GitHub Actions deployed successfully, and the live page was verified after deployment.

**Final artwork URL:** `https://thalevora.com/works/the-courtyard-of-memories/`

---

## 2. Route decision (suggested route vs. actual convention)

The directive suggested `/works/bh-005-the-courtyard-of-memories/` but required verification against the site's actual URL conventions first.

Verified conventions in `src/content/artworks.json` and `src/app/works/[slug]/page.tsx`:

| Work | Slug | Convention |
|---|---|---|
| BH-001 | `the-pearl-legacy` | title-based, **no ID** |
| BH-003 | `the-soul-of-muharraq` | title-based, **no ID** |
| BH-008 | `the-golden-harvest` | title-based, **no ID** |
| JV-002 / JV-003 | `j-veyra-…` | artist-prefixed (prefix disambiguates the artist, not the ID) |

**Decision:** published at **`/works/the-courtyard-of-memories/`** — the conventional title-based slug. Including the `bh-005-` ID would have been the only ID-bearing slug on the site and broken the established pattern the directive told us to follow. The artwork ID BH-005 is displayed on the page (facts row "Reference") and in VisualArtwork `identifier`, so ID traceability is preserved.

---

## 3. Files created and modified

| File | Action |
|---|---|
| `src/content/artworks.json` | **Modified** — BH-005 record inserted between BH-003 and BH-008 (ID/collection order) |
| `public/images/artworks/bh-005-the-courtyard-of-memories.webp` | **Created** — web delivery image, 1254×1254, 490,442 bytes |
| `public/images/artworks/masters/bh-005-the-courtyard-of-memories.png` | **Created** — authoritative master copy, byte-identical to the founder's file (3,092,393 bytes) |
| `evidence/bh005/postbuild-verification.txt` | **Created** — 30/30 post-build checks |
| `evidence/bh005/route-sitemap-counts.txt` | **Created** — before/after counts |
| `evidence/bh005/live-verification.txt` | **Created** — 30/30 live checks |
| `THALEVORA_BH005_PUBLICATION_REPORT.md` | **Created** — this report |

**Not modified (per directive):** page components, styles, layout, metadata helpers, `robots.txt`, `llms.txt`, crawler policy, Organization/WebSite/Person entity definitions, GitHub Actions, canonical domain, DNS/Cloudflare, email, TruzBiz files, all existing artwork records, `package.json` (no new dependencies).

---

## 4. Image implementation

- **Authoritative master:** `BH-005 The Courtyard of Memories.png` supplied by the founder (attached to the directive) — 1254 × 1254 px, 3,092,393 bytes. Verified visually as the courtyard artwork (stone arch, hanging lantern, tree, carved bench with red cushions, brass dallah and dates, colonnaded courtyard, windtower). The ornate golden Instagram composition was **not** used.
- **Master stored:** `public/images/artworks/masters/bh-005-the-courtyard-of-memories.png` — byte-identical copy of the supplied file.
- **Web image:** `bh-005-the-courtyard-of-memories.webp` — 1254 × 1254 (original proportions, no crop/resize/recolour), quality 90 WebP, **490,442 bytes** (peers: 458,770–499,732 bytes). Converted once with the sharp library already shipped as a Next.js dependency — no package.json change.
- **Visual fidelity:** the generated WebP was rendered and compared against the master — no visible degradation.
- **Alt text (302 chars):** "The Courtyard of Memories: a sunlit traditional Bahraini courtyard framed by a stone arch — a carved wooden bench with red patterned cushions, a brass dallah coffee pot and a bowl of dates on a low tray, a glowing hanging lantern, a leafy tree, colonnaded walkways and a windtower against a golden sky."
- **Rendering:** listing card (square frame, `width`/`height` attributes prevent layout shift), detail page (natural 1254×1254, rendered 434×434 with no distortion), responsive layout via the shared `.work-detail` / `.works-grid` media queries (identical markup and CSS to all existing artwork pages; no horizontal overflow observed).

---

## 5. Catalogue record

BH-005 was added to `src/content/artworks.json` following the existing BH pattern:

- `id: BH-005`, `slug: the-courtyard-of-memories`, `contentStatus: "approved"`
- `artist: THALÉVORA` — **not** J. VEYRA (no link or attribution to J. VEYRA anywhere on the page; byline renders as plain brand text because no artist record matches the credit)
- `collection: "Bahrain – Island of Pearls"` (existing en-dash title, unchanged)
- `year: null` — the Instagram publication date (23 Dec 2026) is **not** an artwork year
- `medium: "AI-assisted digital artwork"`; `processDisclosure: "Created through AI-assisted digital art production under THALÉVORA's creative direction."` (directive wording, shown as "Production method")
- `rights: "© 2026 THALÉVORA. Created through AI-assisted digital art production under THALÉVORA's creative direction. Authorised for display…"`, `image.rights` follows the BH pattern
- `story`: the approved Instagram description, verbatim (3 paragraphs, no invented historical claims)
- `storyNote`: records the Instagram publication origin (23 Dec 2026) and the publication directive

**Missing fields reported, not invented:** `year`, `dimensions`, `edition` are `null` — no year, pixel dimensions, edition number, price or further production detail was supplied. `availability: "enquire"` (no price is published anywhere on the site).

---

## 6. Metadata and structured data validation

| Item | Value | Status |
|---|---|---|
| Page title | `The Courtyard of Memories — THALÉVORA` | ✅ unique on the site |
| Meta description | 162 chars: "Some places hold memories beyond their walls. Inspired by the warmth of traditional Bahraini homes, this artwork celebrates the beauty of courtyard life — carved…" | ✅ 70–170 range |
| Canonical | `https://thalevora.com/works/the-courtyard-of-memories/` | ✅ |
| JSON-LD nodes | `Organization`, `WebSite`, `VisualArtwork`, `BreadcrumbList` — exactly one of each, no duplicates or conflicts | ✅ |
| VisualArtwork | `identifier: "BH-005"`, `creator: {Organization, THALÉVORA, url}`, `artMedium`, absolute `image`, canonical `url`, `copyrightNotice` with © 2026 THALÉVORA | ✅ |
| `dateCreated` | omitted (`year: null`) — no publication date used as an artwork date | ✅ |
| Breadcrumb | Home → Works → The Courtyard of Memories | ✅ |
| Internal links | `/works/` listing card → detail page; detail breadcrumb → `/works/`; detail → related works; all verified in built and live HTML | ✅ |
| Sitemap | auto-included by the existing postbuild generator — no sitemap code change | ✅ |
| OG/Twitter | title, description, canonical URL, artwork image (1254×1254) | ✅ |

---

## 7. Test results (before deployment)

| Gate | Result |
|---|---|
| `npm run lint` | ✅ pass (exit 0) |
| `npm run typecheck` | ✅ pass (exit 0) |
| `npm test` | ✅ **12/12 pass** |
| `npm run audit:content:strict` | ✅ pass — **10/10 approved** (was 9; deployment permitted) |
| `npm run build` | ✅ success — BH-005 prerendered as `/works/the-courtyard-of-memories` |
| Post-build verification (scripted) | ✅ **30/30 checks** (title, description length, canonical, JSON-LD, image, alt, listing, sitemap, robots, 5 existing artwork pages) |
| Lighthouse on BH-005 page | ✅ Accessibility **100**, Best Practices **100**, SEO **100** — zero failures |
| Browser console | ✅ zero errors; image loaded at natural 1254×1254, no horizontal overflow |

**Route and sitemap counts (actual values):**

| Metric | Before | After |
|---|---|---|
| Routes (index.html, ex-404) | **16** | **17** |
| `sitemap.xml` URLs | **16** | **17** |

---

## 8. Deployment evidence

- **Commit:** `c072dd1` — *"Publish BH-005 The Courtyard of Memories: catalogue record, artwork page route, optimised webp and master image, sitemap evidence"* (parent `7290218`, pushed to `main` on `jitto-cmd/thalevora`)
- **GitHub Actions:** run `53112328761` — **success**
  - `checks` job ✅ (34s): install, lint, typecheck, tests, content audit, content gate, static build, Pages artifact
  - `deploy` job ✅ (8s): Deploy to GitHub Pages
  - Pre-existing annotation only: Node.js 20 deprecation warning on `actions/upload-artifact@v4` (not introduced by this change)
- Working tree after implementation: only `artworks.json`, the two image files and evidence — no unrelated changes.

---

## 9. Live website verification (30/30 checks)

Run against `https://thalevora.com` after deployment — full output in `evidence/bh005/live-verification.txt`:

- BH-005 page **HTTP 200**; title, 162-char meta description and canonical all correct
- VisualArtwork + BreadcrumbList present exactly once; creator Organization THALÉVORA; identifier BH-005; no `dateCreated`
- Image **HTTP 200**, `image/webp`, **490,442 bytes — byte-identical to the local build**
- Sitemap **17 URLs**, contains the BH-005 URL
- `robots.txt` byte-identical to the approved allow-all policy; `llms.txt` unmodified
- All **14 existing routes HTTP 200** (home, works index, 5 existing artwork pages, artists, artist profile, stories, story, certificates, enquire, privacy)
- Works listing links to BH-005 and shows **6 artwork cards**

---

## 10. Outstanding items and blockers

1. **No blockers — classification A.**
2. **`llms.txt` is now one artwork stale:** it lists 5 artworks and the Bahrain collection IDs (BH-001, BH-003, BH-008) without BH-005. The directive forbade modifying `llms.txt`, so it was left untouched. A follow-up authorisation to refresh it is recommended.
3. **Missing artwork data** (reported, not invented): `year`, `dimensions`, `edition` are unpublished because the founder has not supplied them. Instagram date 23 Dec 2026 recorded in `storyNote` only.
4. **Natural listing change:** because "Related works" is derived from the catalogue, BH-005 now appears in the related section of other artwork pages. No existing record, ID, title or collection was changed.
5. **Screenshot note:** automated browser screenshots were unavailable during verification (desktop window not visible), so visual verification used rendered DOM metrics, image rendering checks, byte comparisons and Lighthouse instead of screenshot captures. The BH-005 page reuses the exact components and CSS of the five existing artwork pages.

---

*Prepared under the BH-005 website publication directive. The founder's approved image and Instagram caption are authoritative; existing THALÉVORA website, catalogue integrity and technical architecture preserved.*

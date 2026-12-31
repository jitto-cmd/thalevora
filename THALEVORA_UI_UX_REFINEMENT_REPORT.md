# THALÉVORA UI/UX Refinement Report

**Date:** 31 December 2026
**Scope:** UI/UX Refinement Directive — visual defects, encoding issues, layout,
typography and responsiveness. This was a refinement of the approved design,
not a redesign.
**Status:** Complete — all checks passing; changes committed locally, not yet
pushed at time of writing (see §8).

---

## 1. Defects found, root causes and corrections

| # | Defect | Root cause | Correction |
|---|--------|-----------|------------|
| D1 | Footer separator rendered `Â·` (mojibake) | The CSS `content` property held a double-encoded UTF-8 middle dot (`Â·` instead of `·`) in `src/styles/site.css` | Replaced with the correct `·` glyph |
| D2 | CSS file-header comment rendered `THALÃ‰VORA â€”` | Same double-encoding corruption in a source comment | Corrected to `THALÉVORA —` |
| D3 | Enquire CTA arrow rendered as the ligature `ﬁ` | Wrong glyph (U+FB01) used instead of `→` in `src/app/enquire/page.tsx` | Replaced with `→`, matching the shared `ArrowLink` component |
| D4 | Homepage hero meta separator showed a stray `A‑` | Corrupted separator characters in `src/app/page.tsx` | Replaced with ` · ` |
| D5 | `CONTACT` appeared as an isolated footer element | Social/contact links were rendered in a second, near-empty `<ul>` separate from the primary nav list | Merged into the single `footerNav` `<ul>`; one list, seven links, no orphan element |
| D6 | Enquire CTA labels truncated in the action column | Grid action column capped at `24ch` with no word-breaking for long labels | Widened to `minmax(0, 28ch)` and added `overflow-wrap: break-word` / `word-break: break-word` on `.pathway__action` |
| D7 | Dead `.work-detail__detail-image` CSS block | Leftover styles from the duplicate-image removal (commit `3bd72ea`); no JSX element uses them | Block removed |
| D8 | Artwork detail spacing/byline flat; artist name not a clear link | Tight byline margin, no link affordance for the artist name | Byline margin uses `clamp()`; new `.work-detail__artist` link style with gold underline and hover; `.facts` / `.work-detail__story` top margins tightened |
| D9 | Artist detail sticky aside jumped on scroll | Fixed `top: 2rem` did not scale with viewport | `top: clamp(2rem, 4vw, 3rem)` |
| D10 | Artist card thumbnails misaligned / variable height | No aspect ratio on `.artist-card__frame img` | `aspect-ratio: 4 / 5; object-fit: cover` |
| D11 | Certificate seal could stretch | No sizing rule on `.certificate-layout__seal img` | `width: 100%; height: auto` |
| D12 | Certificate lookup fields misaligned with the button | Flex form without baseline alignment; field could shrink below content | `.lookup__form` `align-items: flex-end`; `.lookup__field` `min-width: 0` |
| D13 | Artwork `<title>` doubled the brand: "The Pearl Legacy — THALÉVORA — THALÉVORA" | Root-layout `title.template` (`%s — THALÉVORA`) applies to child-segment pages; three house works credit `artist: "THALÉVORA"`, so the brand was appended twice | `generateMetadata` skips the artist suffix when `artwork.artist === site.name`, letting the template add the brand once |

## 2. Files modified

| File | Change |
|------|--------|
| `src/styles/site.css` | D1, D2, D5-support, D6, D7, D8, D9, D10, D11, D12 |
| `src/components/SiteFooter.tsx` | D5 — single footer link list |
| `src/app/enquire/page.tsx` | D3 — `→` arrow glyph |
| `src/app/page.tsx` | D4 — hero meta separator ` · ` |
| `src/app/works/[slug]/page.tsx` | D13 — title brand-suffix deduplication |
| `CHANGELOG.md` | Fix entries added under `### Fixed` |
| `THALEVORA_UI_UX_REFINEMENT_REPORT.md` | This report |

## 3. Preserved (per directive)

- Warm cream background, near-black footer, muted gold accents, serif display
  headings, editorial layout system — all unchanged.
- Approved copy, artwork records, IDs, certificates, enquiry routes and
  business logic — untouched.
- Hosting, DNS and deployment configuration — untouched.
- Empty Instagram/Facebook entries in `site.json` remain empty (no invented
  social profiles).

## 4. Validation results

| Check | Command | Result |
|-------|---------|--------|
| Typecheck | `npm run typecheck` | ✅ pass |
| Lint | `npm run lint` | ✅ pass |
| Tests | `npm test` | ✅ 12/12 pass |
| Build | `npm run build` | ✅ 18 routes, sitemap 16 routes |
| Strict content audit | `npm run audit:content:strict` | ✅ 9/9 approved, "deployment permitted" |

## 5. Responsive QA (automated, Playwright + system Chrome)

**Matrix:** 9 pages × 5 viewports (1440, 1366, 1024, 768, 375 px) = 45
combinations against the production build served locally.

Pages: `/`, `/works/`, `/works/the-pearl-legacy/`, `/artists/`,
`/artists/j-veyra/`, `/certificates/`, `/stories/`, `/enquire/`, `/privacy/`.

| Check | Result |
|-------|--------|
| Horizontal overflow | 0 occurrences (max overflowX = 0 px at every viewport) |
| Elements wider than viewport | 0 |
| Mojibake markers (`Â·`, `â€`, `Ã‰`, `ﬁ`) in rendered text | 0 |
| Collapsed/zero-height images | 0 |
| Enquire CTA truncation | 0 — all 6 labels complete with `→` at every viewport, including 375 px |
| Footer structure | Single `ul.site-footer__links` with 7 links (Works, Stories, Artists, Certificates, Enquire, Privacy, Contact) at every viewport |
| Footer separator | `::before` computed content = `·` |

## 6. Visual and interaction verification

- **Footer** — no isolated CONTACT element; wordmark/tagline left, note +
  single link list right, consistent across all pages.
- **Enquire** — all six routes verified: *Enquire about a work*, *Discuss a
  potential partnership*, *Submit your work*, *Discuss art for a space*,
  *Request art for a property*, *Contact THALÉVORA*.
- **Certificate lookup** — unknown ID (`TH-COA-9999`) returns the zero-record
  message with a working "Request a record check" mailto; whitespace-only
  submit clears the result; register note shows "0 published records".
- **Artwork detail** — single image (no duplicate), artist link styled,
  related works present; titles now read "The Pearl Legacy — THALÉVORA"
  (all three house works) and "… — J. VEYRA — THALÉVORA" for JV works.
- **Typography audit** — exactly one `<h1>` per page across 10 pages, no
  heading-level skips, body 16 px consistent, longest paragraph measure
  88 ch (most pages 65–76 ch).

## 7. Test results summary

- Node test suite: **12/12 pass** (artwork/artist/story/certificate/site/
  enquiry structure, publication rule, route module selection).
- Content audit strict: **9/9 approved**, deployment permitted.
- Build: **18/18 static pages** generated; sitemap 16 routes for
  `https://thalevora.com`.

## 8. Outstanding items and deployment status

- **Not deployed by this session.** Changes are committed locally; push and
  GitHub Pages publication remain the deployment step. No hosting, DNS or
  deployment files were modified.
- Founder input still pending (unchanged, non-blocking): canonical domain
  confirmation (`https://thalevora.com`), contact mailbox, Instagram/Facebook
  URLs.
- Screenshot capture was unavailable (desktop window not visible to the
  capture tool); all visual checks above were verified programmatically
  against the rendered DOM and computed styles instead.

---

*Report prepared 31 December 2026 as part of the THALÉVORA UI/UX Refinement
Directive.*

# Changelog

All notable changes to the THALÉVORA website are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] — Unreleased

First complete build against the *THALÉVORA Website Master Plan and
Implementation Manual v1.0*. Static export for GitHub Pages; content-approved
by the founder in the *Final Correction and Website Publication Authorization*
(all 7 records `approved`, strict audit passing) and cleared for production.

### Added

- Bahrain – Island of Pearls catalogue records **BH-001 The Pearl Legacy**,
  **BH-003 The Soul of Muharraq** and **BH-008 The Golden Harvest**, each with
  the supplied artwork file used byte-for-byte, `contentStatus: "approved"`,
  and creation date, dimensions and edition left unpublished (`null`).
- Optimised WebP display derivatives of the three artwork masters (4.76 MB →
  459 KB for the hero), with the original masters preserved byte-for-byte in
  `public/images/artworks/masters/`.
- `archive/content/artworks-archived-placeholders.json` and `archive/images/`
  — the four mock-up placeholder records (PH-001…PH-004) and their crops,
  archived outside the public build under the publication authorization.
- Homepage hero (BH-001) and two gallery cards (BH-003, BH-008), selected by
  explicit ID lookup in `src/lib/content.ts` so a placeholder can never appear
  in the homepage by array position.
- `founder-review/certificate-registry-pending.json` — TH-COA-0001 preserved
  for founder review with its PDF evidence while issuance is unconfirmed.
- Static Next.js site with 14 indexable routes plus a branded 404:
  `/`, `/works/` and 3 artwork pages, `/stories/` and 3 story pages,
  `/artists/` and `/artists/j-veyra/`, `/certificates/`, `/enquire/`, `/privacy/`.
- Approved homepage composition: hero field, "Now hanging" gallery, artist
  feature panel, certificate record band.
- JSON content layer in `src/content/` typed by `src/lib/types.ts`, with a
  `contentStatus` field on every record (`placeholder` / `draft` / `approved`).
- Certificate lookup against a published JSON register — static, client-side,
  with honest scoping language about what a match does and does not prove.
- Enquiry routes as `mailto:` templates only (collector, art for a space,
  art sourcing, artist submission, general) — no server-side forms.
- Per-route metadata: unique title, description, canonical URL, Open Graph and
  Twitter cards; `sitemap.xml` and `robots.txt` generated after every build.
- Self-hosted variable web fonts (Cormorant Garamond, Inter) with OFL notice
  shipped alongside them in `public/fonts/OFL.txt`.
- Accessibility: skip link, visible focus rings, keyboard navigation order,
  `prefers-reduced-motion`, semantic landmarks, AA colour contrast.
- Checks: ESLint, `tsc --noEmit`, `node --test` content tests, and a content
  audit with report and strict (deploy-gating) modes.
- CI: `.github/workflows/deploy.yml` runs every check on pull requests and
  publishes to GitHub Pages only after the strict content gate passes.

### Changed

- Publication rule is now permanently approved-only in `src/lib/content.ts`:
  `isPublicArtwork` returns true only for `contentStatus === "approved"`, and
  the temporary `FOUNDER_AUTHORISED_PUBLIC_IDS` draft-publication exception was
  removed. All public routes — homepage, `/works/`, artwork detail pages,
  artist pages and story related-works — select through `publicArtworks` /
  `isPublicArtwork`.
- PH-001…PH-004 removed from the active catalogue and their image files
  removed from `public/`; both are preserved in `archive/` (outside the public
  build) and now return 404 if requested directly.
- Introducing THALÉVORA and How to Read a Fine-Art Print Certificate no longer
  promise production disclosures the catalogue cannot substantiate; the
  Certificates page carries the corrected equivalent sentence, and *The Island
  of Pearls* now references the approved BH-001 instead of the removed
  placeholder work.
- The social-sharing image is regenerated from the BH-001 master
  (`/og-image.jpg`, 1200×630) instead of a mock-up crop.
- The J. VEYRA artist record no longer publishes a placeholder statement
  (`statement` is now nullable and omitted until the artist supplies one);
  its editorial image rights note states the actual basis.
- Public certificate register emptied (`records: []`) pending reconciliation
  of TH-COA-0001's physical issuance and handover.
- Content tests: publication-rule tests assert the approved-only rule in
  source, that the authorisation exception stays removed, that archived
  placeholders never re-enter the active catalogue, and that public route
  modules never import the raw `artworks` array.

### Fixed

- Brush rules inherited the surrounding text colour instead of the gold accent;
  the hero rule now uses `--gold-on-dark` and the artist-feature rule `--gold`.
- Long arrow-link labels forced a horizontal scrollbar on `/enquire/` at 360 px;
  the pathway action column no longer sets `white-space: nowrap`, and arrow
  links can wrap within their container.
- Arrow links on the dark hero hovered to `--gold-on-light`, which failed AA on
  deep teal; they now hover to `--gold-on-dark`.
- Footer legal line was 4.17:1 against the near-black footer; opacity raised to
  meet 4.5:1.
- The 404 page reused the homepage title; it now has its own title and
  description and is marked `noindex`.
- `scripts/download-fonts.mjs` wrote per-weight file names that did not match
  the single variable files referenced in `tokens.css`; it now requests the
  `400..500` range and writes the names the stylesheet expects.
- UI/UX refinement pass: footer contact links were a stranded second list and
  now join the primary footer navigation in a single list; the footer
  separator, an Enquire CTA arrow and a homepage hero separator displayed
  double-encoded UTF-8 artefacts (`Â·`, `ﬁ`, `A‑`) and now render the
  intended glyphs.
- Enquire pathway labels could clip inside the action column; the column is
  wider and wraps long labels, with all six CTAs verified complete from
  375 px to 1440 px.
- Artwork `<title>` duplicated the brand for house works
  ("… — THALÉVORA — THALÉVORA"); the artist suffix is skipped when the
  artist is THALÉVORA itself, so the layout template adds it once.
- Removed the unused `.work-detail__detail-image` block left over from the
  duplicate-image removal; artist thumbnails now use a fixed 4:5 frame,
  certificate seal images scale to their container, and the certificate
  lookup form aligns its fields to the button baseline.

### Open items (non-blocking)

- The written rights record and third-party rights/tool-licensing review for
  the three Bahrain-collection artworks remain outstanding and are stated
  honestly on each artwork page.
- J. VEYRA's artist statement and a genuine portrait/artwork image are omitted
  rather than faked; the profile image is still a mock-up crop (editorial use).
- Certificate TH-COA-0001 stays unpublished until its physical issuance and
  handover are reconciled.
- Instagram and Facebook links are omitted because the official URLs are unknown.
- `/exhibitions/` and `/shipping-returns/` are intentionally not routed or
  linked until real content exists.

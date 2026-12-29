# Changelog

All notable changes to the THALÉVORA website are recorded here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] — Unreleased

First complete build against the *THALÉVORA Website Master Plan and
Implementation Manual v1.0*. Static export for GitHub Pages; **not yet cleared
for production** because content approval is outstanding.

### Added

- Static Next.js site with 15 indexable routes plus a branded 404:
  `/`, `/works/` and 4 artwork pages, `/stories/` and 3 story pages,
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

### Known gaps (block production)

- All artwork images and the social preview image are crops of the approved
  mockup and are flagged `PLACEHOLDER`.
- Four artwork records are `placeholder`; one artist and three stories are
  `draft`. The strict content audit fails until all are `approved`.
- Canonical domain `https://thalevora.com` and contact `hello@thalevora.com`
  are pending founder confirmation.
- Instagram and Facebook links are omitted because the official URLs are unknown.
- `/exhibitions/` and `/shipping-returns/` are intentionally not routed or
  linked until real content exists.

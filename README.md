# THALÉVORA — website

Static editorial website for THALÉVORA, an independent international art house.
Built with Next.js (App Router) and exported as plain HTML for GitHub Pages.

- **Status:** built, content-approved and verified locally. All 7 content
  records are `approved`, so `audit:content:strict` passes and the deploy job
  is cleared to publish.
- **Spec:** follows *THALÉVORA Website Master Plan and Implementation Manual v1.0*.
- **Stack:** Next.js 16 · React 19 · TypeScript · no backend, no database, no paid services.

---

## Quick start

```bash
npm ci            # install from the lockfile
npm run dev       # development server on http://localhost:3000
npm run build     # static export into out/ (+ sitemap.xml and robots.txt)
npm run preview   # serve out/ on http://localhost:4173
```

The static export is fully self-contained: every route is a real HTML file, fonts and
images are local, and there is no client-side router dependency for first paint.

## Checks

| Command | What it does |
| --- | --- |
| `npm run lint` | ESLint (Next.js config, flat config) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | `node --test` — content structure, controlled vocabulary, certificate register |
| `npm run audit:content` | Content audit, **report mode** (always exits 0) |
| `npm run audit:content:strict` | Content audit, **gate mode** (exits 1 while anything is unapproved) |

All five must pass before a release. The strict audit is what keeps unapproved
content off the live site.

## Content editing

All copy lives as JSON in `src/content/`. Nothing is hard-coded in components.

| File | Feeds |
| --- | --- |
| `site.json` | name, tagline, location, canonical domain, contact email, positioning lines |
| `artworks.json` | `/works/` index and every `/works/[slug]/` page |
| `artists.json` | `/artists/` index and `/artists/[slug]/` |
| `stories.json` | `/stories/` index and `/stories/[slug]/` |
| `enquiries.json` | the four enquiry pathways and their `mailto:` templates |
| `certificate-registry.json` | the public certificate lookup register |

Every record carries a `contentStatus` field:

- `placeholder` — stands in for real content. **Must never ship.**
- `draft` — written, awaiting founder approval.
- `approved` — signed off and publishable.

To edit content:

1. Change the JSON.
2. Run `npm test` (structure) and `npm run audit:content` (status report).
3. Run `npm run build` and check the affected pages.

When a record moves to `approved`, also confirm its image rights — see
[LICENSES.md](LICENSES.md).

## Project layout

```
src/app/            routes (App Router) + per-page metadata
src/components/     header, footer, cards, arrow links, brush rule, lookup
src/content/        JSON content (single source of truth)
src/lib/            typed access, metadata helper, mailto builders, site config
src/styles/         tokens.css (palette, type, a11y) + site.css (components)
scripts/            sitemap, content audit, font download, preview server
tests/              node:test content checks
.github/workflows/  checks + gated GitHub Pages deploy
public/             brand marks, artwork images, self-hosted fonts, icons
```

## Routes

`/` · `/works/` · `/works/[slug]/` (4) · `/stories/` · `/stories/[slug]/` (3) ·
`/artists/` · `/artists/j-veyra/` · `/certificates/` · `/enquire/` · `/privacy/`
plus a branded `404.html`.

Deliberately **not** linked from the navigation: `/exhibitions/` and
`/shipping-returns/`. Those sections have no real content yet, so the routes are
not exposed (the manual forbids publishing empty pages).

## Accessibility and metadata

- WCAG 2.2 AA target; Lighthouse accessibility, SEO and best practices all score 100
  on the audited routes.
- Visible focus rings, skip link, keyboard-reachable navigation, `prefers-reduced-motion`
  honoured, semantic landmarks and a single `h1` per page.
- Every indexable route has a unique title, description, canonical URL and Open Graph
  tags; the 404 page is `noindex`.
- `sitemap.xml` and `robots.txt` are generated after each build; the 404 route is excluded.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` runs on pull requests and on pushes to `main`:

1. `npm ci` → lint → typecheck → test → content audit (report).
2. **On non-PR runs only:** `npm run audit:content:strict`. If any record is still
   `placeholder` or `draft`, the workflow fails here and **nothing is published**.
3. Build the static export and deploy `out/` with `actions/deploy-pages`.

To publish: approve the content, set the repository Pages source to
**GitHub Actions**, and push to `main`.

### Live URL

`https://thalevora.com` — confirmed by the founder as the production domain
(Final Correction and Website Publication Authorization). The contact address
`hello@thalevora.com` is **not published on the site** because Hostinger DNS
shows the mailbox is not operational (MX `0 .`, SPF `v=spf1 -all`, DMARC
`p=reject`); it must only be published once the mailbox is confirmed working.
Instagram and Facebook links are omitted rather than invented.

## Known limitations

- **Artwork images are optimised WebP derivatives** generated from the
  founder-supplied masters, which are preserved byte-for-byte in
  `public/images/artworks/masters/`. The four mock-up placeholder crops
  (PH-001…PH-004) are archived outside the public build in `archive/images/`
  and can no longer be fetched.
- **J. VEYRA profile imagery** is still a crop of the approved homepage
  mock-up (editorial use, stated in `image.rights`); a genuine portrait or
  artwork crop should replace it when the artist supplies one. No artist
  statement is published until one is supplied and approved.
- **No social links in the footer.** Official Instagram/Facebook URLs are unknown, so
  they are omitted rather than invented.
- **Certificate lookup is client-side.** It checks a published JSON register shipped
  with the site; it confirms a record exists, it is not a cryptographic authentication
  system. There is no server and no live database. The register is intentionally
  empty until TH-COA-0001's physical issuance and handover are reconciled.
- **Enquiries are `mailto:` only.** No server-side forms, no analytics, no cookies.
- **Content gate stays armed.** Any future record below `approved` fails
  `audit:content:strict` and blocks the CI deploy by design.

## Pending founder inputs

1. Written rights record and third-party rights/tool-licensing review for the
   three Bahrain – Island of Pearls artworks (stated honestly on each page).
2. J. VEYRA artist statement and a genuine portrait/artwork image (both
   currently omitted rather than faked).
3. Reconciliation of certificate TH-COA-0001's physical issuance and handover
   (held unpublished in `founder-review/certificate-registry-pending.json`).
4. Configure and confirm an operational mailbox for `hello@thalevora.com` (real MX/SPF/DKIM/DMARC on Hostinger, preserving existing records), then publish the address on the site.
5. Official Instagram / Facebook URLs (or confirmation that they stay omitted).
6. Real content decision for `/exhibitions/` and `/shipping-returns/`.

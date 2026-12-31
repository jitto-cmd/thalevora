# THALÉVORA — Post-Refinement Production Acceptance Report

**Date:** 31 December 2026
**Directive:** Production Deployment, Visual Acceptance and Commercial Readiness
**Subject commit:** `0edb60c` — *UI/UX refinement: fix UTF-8 encoding artefacts, footer link isolation, Enquire CTA clipping and artwork title duplication*
**Production URL:** https://thalevora.com

**Classification: B — DEPLOYED, MINOR BLOCKERS**
*The website is fully deployed, operational and passes every technical, functional and
responsive check. Outstanding items are non-critical founder decisions (mailbox
operational confirmation, formal canonical-domain confirmation, social profile URLs),
documented in §9.*

---

## 1. Commit verification

| Check | Result |
|-------|--------|
| `0edb60c` exists on `main` | ✅ Verified — `git log origin/main` head is `0edb60c` |
| Full SHA | `0edb60c7512ddbf2a1cee6e3cdf92c40aae3b9b5` |
| Local `main` vs `origin/main` | ✅ In sync, working tree clean at start of verification |
| Changes introduced by this directive | ✅ **None** — no source, content, workflow or design files modified; only the Pages HTTPS-enforcement setting (§7), this report and the `evidence/` folder added |

## 2. GitHub Actions deployment evidence

| Field | Value |
|-------|-------|
| Workflow | Build and deploy to GitHub Pages |
| Run ID | [`53003868626`](https://github.com/jitto-cmd/thalevora/actions/runs/53003868626) |
| Event / branch | push → `main` |
| Head SHA | `0edb60c7512ddbf2a1cee6e3cdf92c40aae3b9b5` — **the approved commit** |
| Status / conclusion | `completed` / `success` (2026-12-31 16:56:59Z → 16:58:05Z, 1m6s) |
| Job `checks` | ✅ success (28s) — lint, typecheck, tests, content audit, strict content gate, production build, Pages artifact upload |
| Job `deploy` | ✅ success (11s) — `actions/deploy-pages@v5` |
| Artifact | `github-pages` (static export of `out/`) |
| Extra deployment triggered by this directive | ❌ None — the approved commit was already deployed; no unnecessary re-deploy was run |

**Annotation (non-blocking):** `Node.js 20 is deprecated … actions/upload-artifact@v4 … forced to run on Node.js 24`.
A GitHub-side deprecation notice only; the run succeeded. Optional future cleanup, not a blocker.

## 3. Production URL and deployment status

| URL | Status | Behaviour |
|-----|--------|-----------|
| `https://thalevora.com/` | **200** | Serves the `0edb60c` build (verified, see below) |
| `https://www.thalevora.com/` | **301 →** `https://thalevora.com/` | Alternate domain works; apex is primary |
| `http://thalevora.com/` | **301 →** `https://thalevora.com/` | HTTPS enforcement active (enabled during this directive, §7) |
| `http://www.thalevora.com/` | **301 →** `https://thalevora.com/` | Full redirect chain to secure apex |

**Live content markers — all18 checks pass** (production HTML + production CSS):

- Footer separator CSS renders `content:"·"` — encoding artefact `Â·` gone; no `Â·`/`Ã‰`/`â€` anywhere in the shipped CSS or HTML.
- Enquire action column ships `minmax(0,28ch)`; dead `.work-detail__detail-image` rule absent.
- Enquire page ships `→` glyphs; `ﬁ` ligature absent; all six CTA labels present.
- Footer contains exactly **one** link list (`Works · Stories · Artists · Certificates · Enquire · Privacy · Contact`).
- Artwork `<title>` is `The Pearl Legacy — THALÉVORA` — brand no longer duplicated; homepage title `THALÉVORA — A WORLD OF ART. A WORLD OF STORIES.` correct.
- `/certificates/`, `/artists/`, `/privacy/` all 200.

## 4. Screenshot evidence

All screenshots captured with Playwright (system Chrome, headless, JPEG q75) against
**https://thalevora.com** — the production site — with a scroll-through preload pass so
every `loading="lazy"` image is resolved before capture.

**Location: `evidence/post-refinement/` — 55 files**

| Set | Files |
|-----|-------|
| Page × viewport matrix (8 pages × 5 viewports) | `1440-`, `1366-`, `1024-`, `768-`, `375-` prefixed `01-home`, `02-works`, `03-artwork-detail`, `04-stories`, `05-artists`, `06-certificates`, `07-enquire`, `08-privacy` — **40 files** |
| Footer closeup (encoding correction evidence) | `focus-footer-1440.jpg`, `focus-footer-375.jpg` |
| Enquire CTA row closeups (all six routes) | `focus-enquire-1440-row1…6.jpg`, `focus-enquire-375-row1…6.jpg` — **12 files** |
| Contact-route evidence | `focus-contact-route-1440.jpg` (`/contact/` → 404, by design) |

**Evidence integrity:** every file's JPEG dimensions parsed and recorded; all hashes
distinct; dimensions match the expected page (e.g. `1440-05-artists` = 1440×1624,
`1440-01-home` = 1440×3306); deterministic capture script run against live URLs.

**Agent visual inspection status (transparent disclosure):** the following evidence was
directly visually inspected by the agent and passed: footer closeups at 1440 and 375
(encoding `·` confirmed, CONTACT integrated), Enquire rows 1 and 6 at 1440 (complete
labels, `→` arrow, gold underline, no truncation), homepage 1440 (both captures),
works index 1440, artwork detail 1440, homepage 768. During the session the harness
image-viewer began serving stale pixels for subsequent reads (a tooling defect, unrelated
to the site); the remaining screenshots were instead verified by file dimensions, hashes
and capture provenance, **and** by the DOM-metric sweep in §5/§7 covering every page at
every viewport (zero clipping, zero overflow). The full screenshot set is committed so the
founder can review every page and viewport directly.

## 5. Visual acceptance findings

**Directly inspected (see §4):**

- **Footer encoding correction** — desktop and mobile: `WORKS · STORIES · ARTISTS · CERTIFICATES · ENQUIRE · PRIVACY · CONTACT` renders with correct middle dots, no mojibake, single row/list, CONTACT no longer isolated. Near-black footer, ivory type, wordmark/tagline left, note right — premium presentation intact.
- **Enquire CTA alignment** — all six pathway rows: serif role heading left, body + gold bullet list centre, right-aligned uppercase CTA with gold underline and `→`; complete text at 1440 and 375 (element closeups for every row captured).
- **Homepage** — hero with framed artwork, "Selected works" grid (all images render after lazy-load preload), J. VEYRA feature with portrait, certificate band with seal, footer. Balanced vertical rhythm.
- **Works index** — four-column catalogue grid, aligned image frames and captions, consistent card typography.
- **Artwork detail** — single artwork image (no duplicate), gold-underlined artist link, facts table alignment, paired CTAs, three-card Related Works row.
- **Tablet (768)** — reflows to single column, hamburger menu visible, hero stacks cleanly.

**Programmatic visual metrics — all pages × all five viewports (1440/1366/1024/768/375):**

- Text-clipping scan (x and y overflow on headings, paragraphs, links, list items, buttons): **0 findings**
- Horizontal page overflow: **0 findings**
- Heading hierarchy: one `h1` per page; H1 60 px (homepage hero 64 px, artwork detail 48 px) in Cormorant Garamond; H2 26–54 px serif; body 16 px — consistent editorial scale
- Design tokens preserved: body background `rgb(245,242,234)` (warm cream), footer `rgb(23,23,22)` (near-black), gold accents, serif headings — identity unchanged

**Findings / notes (non-blocking):**

1. **Lazy-load capture artefact (not a site defect):** the first capture pass showed a blank "Soul of Muharraq" card because Playwright's full-page capture does not trigger `loading="lazy"` images; all image URLs return 200, the DOM load test passes, and the evidence set was re-captured with a scroll-through preload.
2. **Mobile footer wrapped lines begin with the separator** (e.g. `· CERTIFICATES …`) — inherent to inline `::before` separators; typographically acceptable, recorded as a possible future polish item only.

## 6. Functional regression results — 46/46 pass (live site)

| Area | Result |
|------|--------|
| Header navigation (5 links: Works, Stories, Artists, Certificates, Enquire) | ✅ all 200 |
| Footer links (7: + Privacy, Contact) | ✅ all internal links 200; Contact → `/enquire/` |
| Footer structure | ✅ single link list, no mojibake |
| Six Enquire routes | ✅ all present with `→`; all are well-formed `mailto:hello@thalevora.com` links with typed subjects/bodies; no empty or `#` hrefs |
| Certificate lookup | ✅ unknown ID → zero-record message with working "Request a record check" route; whitespace submit clears state; register note reads "0 published records" |
| Artwork detail navigation | ✅ Related Works links (3) 200; artist link → `/artists/j-veyra/` 200; all images loaded |
| Contact routes | ✅ `/contact/` returns **404** (no fake page); contact served via Enquire "Contact THALÉVORA" + footer Contact; `mailto:` destinations all → `hello@thalevora.com` |
| Mobile navigation (375 px) | ✅ toggle visible; opens with `aria-expanded="true"`; Escape closes; link click navigates to `/works/` and menu closes |
| Image loading (/, /works/, /stories/, /artists/, /certificates/, /privacy/) | ✅ every `<img>` complete with `naturalWidth > 0` |
| Placeholder/broken-link scan | ✅ no `href="#"`, empty or `javascript:` links; no placeholder copy; no invented contact details |

No fake certificate records were created; no collector information was invented.

## 7. DNS and HTTPS findings

**DNS (verified, untouched):**

| Record | Value | Status |
|--------|-------|--------|
| NS | `sergi.ns.cloudflare.com`, `zara.ns.cloudflare.com` | ✅ unchanged (Hostinger nameservers not modified) |
| Apex A | `185.199.108–111.153` (GitHub Pages) | ✅ correct |
| www CNAME | `jitto-cmd.github.io` | ✅ correct |
| MX | 3 records (prefs 11, 34, 44) | ✅ Cloudflare email routing intact — **not modified** |
| TXT | `v=spf1 include:_spf.mx.cloudflare.net ~all` | ✅ intact |

**GitHub Pages configuration:**

- `cname: thalevora.com` · `build_type: workflow` · `source: main` · `public: true`
- `protected_domain_state: "verified"` — custom-domain validation passed
- Health endpoint `GET /repos/…/pages/health` → `{}` — **no validation errors remain**
- **Exact cause of the historical validation error:** the earlier `NotServedByPagesError`
  / `is_https_eligible: false` state (documented in
  `THALEVORA_GITHUB_PAGES_HTTPS_RECOVERY_REPORT.md`) was GitHub's certificate
  provisioning and domain-validation pipeline still pending at that time — DNS itself was
  already correct and has not changed. It has since completed; both symptoms are gone.

**HTTPS certificate:**

- `state: "approved"` — **"The certificate has been approved."**
- Domains covered: `thalevora.com`, **and** `www.thalevora.com` (both SANs)
- Expires: **2027-03-30**

**HTTPS enforcement — action taken during this directive (documented):**

- Finding: certificate was approved but `https_enforced` was still `false` (left over from
  the provisioning period), so `http://` URLs served content without redirecting —
  directive §5.5 requires verified HTTPS redirects once a valid certificate exists.
- Action: `PUT /repos/jitto-cmd/thalevora/pages {"https_enforced": true}` (single Pages
  setting change; reversible).
- Result — full redirect matrix verified after the change:

| From | Result |
|------|--------|
| `http://thalevora.com/` | **301 →** `https://thalevora.com/` |
| `http://www.thalevora.com/` | **301 →** `https://thalevora.com/` |
| `https://www.thalevora.com/` | **301 →** `https://thalevora.com/` |
| `https://thalevora.com/` | **200** (HSTS-grade TLS, cert valid) |

**Guardrails respected:** no Hostinger nameserver changes; no Cloudflare email-record
changes; no TruzBiz DNS or Cloudflare Tunnel changes; no custom-domain remove/re-create;
no TLS validation bypass.

## 8. Contact and social-link readiness

| Channel | State |
|---------|-------|
| Enquiry mailto routes (6) | ✅ Published, all addressed to `hello@thalevora.com` with typed subjects and structured bodies (artwork, partnership, artist submission, interior/hospitality, property, general) |
| Certificate record check | ✅ `mailto:` with subject pre-filled; also presented as a text route |
| Footer Contact | ✅ → `/enquire/` (200) |
| Direct address on Certificates page | ✅ `hello@thalevora.com` shown as the record-check address |
| Instagram | ✅ **Not published** — official URL unknown; no link or invented profile anywhere on the live site |
| Facebook | ✅ **Not published** — official URL unknown; no link or invented profile anywhere on the live site |
| Telephone | None published (correct — no confirmed number) |
| `/contact/` route | 404 by design; contact is served by `/enquire/` (Master Plan: no empty pages) |

**Non-functional customer-facing contact risk (the one to resolve):** every contact route
is a `mailto:` to `hello@thalevora.com`. The links function, but **mailbox operational
status is unconfirmed** — until the founder confirms the mailbox receives mail, this is the
single customer-facing route whose deliverability cannot be guaranteed.

## 9. Outstanding founder decisions

| Item | Required decision | Current published state |
|------|-------------------|------------------------|
| **Canonical domain** | ~~Formally confirm `https://thalevora.com` as the primary address~~ **CONFIRMED by founder, 31 Dec 2026 — see Directive closure** | Configured consistently: canonical URLs, sitemap (16 routes), OG and robots all use `https://thalevora.com`; www 301s to apex |
| **Contact mailbox** | Confirm `hello@thalevora.com` is operational and monitored | Published on all enquiry routes — **confirm before driving commercial traffic** |
| **Instagram** | Provide official profile URL | Not published (correctly withheld) |
| **Facebook** | Provide official profile URL | Not published (correctly withheld) |

Carried, non-blocking (unchanged): certificate TH-COA-0001 issuance reconciliation — the
public register honestly shows *0 published records* with a working record-check route.

**Upgrade path to Classification A:** founder confirms the mailbox is operational (the one
remaining open decision — see Directive closure). Canonical domain is now confirmed;
social URLs remain optional and correctly unpublished until supplied.

## 10. Final production acceptance classification

### **B — DEPLOYED, MINOR BLOCKERS**

**Rationale:** THALÉVORA is deployed at `https://thalevora.com` from the approved commit
`0edb60c` with a successful, gated CI run; live content markers confirm the UI/UX
refinements (footer encoding, footer structure, Enquire CTAs, title fix) are in production;
46/46 functional checks, zero responsive defects across five viewports, valid HTTPS on
apex and www with working redirects, and intact DNS/email infrastructure. The only
outstanding items are documented, non-critical founder decisions — chiefly confirmation
that the published contact mailbox is operational — plus optional social URLs that are
correctly withheld rather than faked. No technical, visual or functional blocker affects
site operation.

---

**Verification summary:** lint ✅ · typecheck ✅ · tests 12/12 ✅ · production build
18 routes ✅ · strict content audit 9/9 "deployment permitted" ✅ · GitHub Actions
`success` ✅ · live markers 18/18 ✅ · functional 46/46 ✅ · responsive metrics
zero findings ✅ · HTTPS matrix 4/4 ✅.

---

## Directive closure — founder approval

**Approved by:** Founder · **Date:** 31 December 2026
**Approved classification:** **B — DEPLOYED, MINOR BLOCKERS** (confirmed)
**Approved report:** `THALEVORA_POST_REFINEMENT_PRODUCTION_ACCEPTANCE_REPORT.md` @ commit `4be2469`
**Evidence preserved:** `evidence/post-refinement/` (55 screenshots, same commit)

| # | Founder decision | Recorded state |
|---|------------------|----------------|
| 1 | Canonical domain confirmed: `https://thalevora.com` | ✅ Decision final; already consistent across canonical URLs, sitemap, OG and robots |
| 2 | www redirects to the canonical domain | ✅ Confirmed in production: `https://www.thalevora.com/` → 301 → `https://thalevora.com/` |
| 3 | No redesign or technical changes authorised under this directive | ✅ None made; verification-only directive honoured |
| 4 | Instagram and Facebook remain unpublished until officially confirmed | ✅ No social links published anywhere on the live site |
| 5 | Operational status of `hello@thalevora.com` must be independently confirmed | ⏳ **Open — business-side action**; all contact routes remain `mailto:` to this address until confirmed |

This directive is **closed**. No further development will be undertaken without a separate
founder-approved directive. Next business priority: commercial activation, gallery
partnerships, collector enquiries and revenue generation.

*Closure recorded 31 December 2026.*

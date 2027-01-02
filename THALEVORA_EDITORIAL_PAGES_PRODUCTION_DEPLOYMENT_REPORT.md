# THALÉVORA — Editorial Pages Production Deployment Report

**Directive:** Second-Stage Editorial Pages UI/UX Refinement (Stories · Certificates · Privacy Notice)
**Founder decision:** FOUNDER APPROVED — Classification A → authorised for production deployment
**Deployed by:** existing GitHub Actions "Build and deploy to GitHub Pages" workflow (no new process introduced)

---

## 1. Final commit hash

| | |
|---|---|
| Final commit | **`87c149c`** — "Add Stage 2 founder review screenshots (approved 1440px captures)" |
| Branch | `main` |
| Repository | `https://github.com/jitto-cmd/thalevora.git` |
| Working tree at push | clean (no unrelated modifications; only approved changes present) |

## 2. Pushed commit hashes

Push `4b175b8..87c149c` (4 commits, all approved, ancestry verified before push — no
reset, overwrite or discard at any point):

| Hash | Subject |
|---|---|
| `dc2a10f` | refine editorial pages: stories rows, certificates proportions, privacy reading width (UI/UX directive) |
| `6640184` | add editorial pages refinement report and before/after evidence (pending founder review, not deployed) |
| `b8321d0` | Second-stage UI/UX refinement: Stories, Certificates, Privacy whitespace balance |
| `87c149c` | Add Stage 2 founder review screenshots (approved 1440px captures) |

Post-push divergence: `0 / 0` (local == origin/main).

## 3. GitHub Actions run

| | |
|---|---|
| Run ID | **`53250032512`** |
| Workflow | Build and deploy to GitHub Pages (`main` push) |
| URL | https://github.com/jitto-cmd/thalevora/actions/runs/53250032512 |
| Result | **success** (`gh run watch --exit-status` exit 0) |
| Started | 2027-01-02T04:46:17Z |
| Completed | 2027-01-02T04:47:04Z |
| Annotation | 1 pre-existing warning: `actions/upload-artifact@v4` targets Node.js 20 (forced to Node 24) — informational, not a failure |

## 4. Production deployment timestamp

**2027-01-02T04:47:04Z** (workflow completion; GitHub Pages serving the new build
immediately afterwards — verified live thereafter).

## 5. Live verification of all 17 routes

Fetched directly from `https://thalevora.com` after deployment:

| Check | Result |
|---|---|
| All 17 sitemap routes | ✅ **HTTP 200** (home, 2 artists, certificates, enquire, privacy, 4 stories, 8 works) |
| Live sitemap vs approved build | ✅ **byte-identical** (MD5 `8EDAB5F2EA1B04B9BD0B9E9B47FBBDE3`, 3106 bytes, 17 routes) |
| `robots.txt` | ✅ 200, unmodified |

## 6. Screenshots — live production at 1440 px

`evidence/editorial-uiux/production/`:

| File | Bytes | MD5 vs approved Stage 2 screenshot |
|---|---|---|
| `live-stories-1440.png` | 811,821 | ✅ **identical** (`7D7E7EEAC04D…`) |
| `live-certificates-1440.png` | 289,782 | ✅ **identical** (`5D73A9FE38D4…`) |
| `live-privacy-1440.png` | 255,075 | ✅ **identical** (`1358987F08A8…`) |

The live site renders **pixel-for-pixel the same** as the screenshots the founder approved.

## 7. Responsive QA results (live site, CDP probe)

Evidence: `live-verify.mjs` + `live-verify-results.json` — 4 pages × 5 widths
(1440/1280/1024/768/390) against production.

| Check | Result |
|---|---|
| Horizontal overflow | ✅ **0** — `scrollWidth == clientWidth` at all 20 combinations |
| Broken images | ✅ **0** — 34 image instances checked, all loaded |
| Browser console errors | ✅ **0** — zero exceptions / `console.error` / error-level log entries on production |
| Header & footer | ✅ present on every page; header/footer text identical across the three refined pages |

**Stories**

| Width | Featured | Image row | Text row | Thumb aspect |
|---|---|---|---|---|
| 1440 | 670px │ 583px | 547px │ 706px | 1600×1751 natural = rendered ratio 0.914/0.913 ✅ |
| 1280 | 596px │ 518px | 486px │ 627px | 0.914 / 0.914 ✅ |
| 1024 | 477px │ 414px | 389px │ 502px | 0.914 / 0.913 ✅ |
| 768 / 390 | single column | single column | single column | 0.914 / 0.914 ✅ |

Natural aspect ratio preserved at every width (no distortion, no square crop).

**Certificates**

| Width | Columns | Seal in aside | Sticky removed | Left column starts with |
|---|---|---|---|---|
| 1440 | 645px │ 586px (1.1/1) ✅ | ✅ | ✅ `static` | "What a certificate records" ✅ |
| 1280 | 573px │ 521px ✅ | ✅ | ✅ | ✅ |
| 1024 | 459px │ 417px ✅ | ✅ | ✅ | ✅ |
| 768 / 390 | single column ✅ | ✅ | ✅ | ✅ |

**Privacy Notice**

| Width | column-count | Headings | Stranded headings | DOM order |
|---|---|---|---|---|
| 1440 / 1280 / 1024 | **2** ✅ | 9 | **0** ✅ | `H2,P ×9 + P` ✅ |
| 768 / 390 | 1 (auto) ✅ | 9 | 0 ✅ | `H2,P ×9 + P` ✅ (identical sequence) |

**Privacy wording integrity:** live prose text vs approved local build —
**identical** (2,113 chars, SHA-256 `68c02835d10d0b3e` both sides). Additionally,
`git diff 4b175b8..HEAD -- src/app/privacy/page.tsx` shows only `className` additions —
**no statement was rewritten, removed, summarised or altered.**

**Artwork pages unaffected:** `/works/the-pearl-legacy/` spot-check — correct title and h1,
0 overflow, 5/5 images loaded, header/footer intact. Source diff `4b175b8..HEAD` touches
no artwork, catalogue, BH-005, robots.txt, llms.txt, TruzBiz, DNS/Cloudflare or email files.

## 8. Certificate functionality results (live production)

| Scenario | Input | Live result |
|---|---|---|
| Empty input | `""` | Result area cleared — no message ✅ |
| Whitespace-only | `"   "` | Cleared after normalisation ✅ |
| Unknown record | `BH-999` | "No matching entry was found in the published reference register…" ✅ |
| Normalised input | `"  th coa 0001 "` | Parsed without error → not-found message ✅ |
| Known-record candidate | `TH-COA-0001` | Not-found path (register publishes 0 records as at 2026-12-29) ✅ |

Lookup logic, validation, normalisation and certificate records were never modified
(`CertificateLookup.tsx` and `certificate-registry.json` are absent from the diff).

## 9. Final test results (pre-push gates, all on the exact pushed tree)

| Gate | Command | Result |
|---|---|---|
| Lint | `npm run lint` | ✅ exit 0 |
| Type checking | `npm run typecheck` | ✅ exit 0 |
| Existing test suite | `npm test` | ✅ 12 pass / 0 fail / 0 skipped |
| Strict content audit | `npm run audit:content:strict` | ✅ "all content approved — deployment permitted" |
| Production build | `npm run build` | ✅ exit 0 |
| Route generation | postbuild sitemap | ✅ 17 routes |
| Local route smoke test | 17/17 on built output | ✅ all HTTP 200 |

## 10. Outstanding issues

1. **CI annotation (pre-existing):** `actions/upload-artifact@v4` runs on a deprecated
   Node 20 target (forced to Node 24). Informational; no action taken (would require
   changing the workflow, which the directive prohibits).
2. **`llms.txt` underlists the artwork catalogue by one entry** — pre-existing, flagged in
   earlier stages, deliberately **not modified** (directive: do not modify llms.txt).
3. **Local preview server** emits RSC prefetch 404s on Windows exports — a local-only
   artifact; **production shows zero console errors** (verified above).
4. **Known-record lookup branch** remains unexercisable while the register publishes 0
   records — behaviour verified by code inspection and the untouched unit suite.

No blocking issues.

---

## Final classification

**A — DEPLOYED AND VERIFIED:** Deployment succeeded, all tests passed and the live website
matches the approved screenshots (MD5-identical 1440 px captures; zero console errors;
zero overflow; 17/17 routes 200; sitemap byte-identical).

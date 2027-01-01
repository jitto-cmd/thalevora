# THALÉVORA — Global Search Visibility Audit

**Directive:** Global Search Visibility & AI Discoverability Programme — Stages 1, 2 and 7
**Date:** 1 January 2027
**Canonical domain:** https://thalevora.com
**Status:** Complete — findings and root causes recorded; implementation reported separately in `THALEVORA_SEO_IMPLEMENTATION_REPORT.md`

---

## 1. Initial findings (executive summary)

THALÉVORA and J. VEYRA are **not currently discoverable through any major search engine or AI
search surface tested**. The website itself is technically healthy: all 16 public pages return
200, carry correct canonical URLs, are indexable (`index, follow`), are listed in the sitemap,
and load fast with excellent Core Web Vitals.

The gap is **discovery and registration, not technology**. The site was published on 30–31
December 2026, has never been registered with Google Search Console or Bing Webmaster Tools,
has no backlinks or external citations, and its name collides with several established
similar-name entities. This is a normal state for a days-old domain — it is not a deindexing
event, and no evidence of penalisation was found anywhere.

**Search engines do not currently show the site. This is a discovery problem with known
causes, all of which are addressable.**

---

## 2. Stage One — Search visibility audit

### 2.1 Test matrix and results (1 January 2027)

| Surface | Accessible? | Official pages found | Notes |
|---|---|---|---|
| Google Search | Yes (via search tool) | **None** | `site:thalevora.com` → no thalevora.com results; exact-name queries return only similar-name entities |
| Bing Search | Partially | Homepage appeared at **position 1** for "thalevora" earlier in the audit; `site:thalevora.com` → no results; later plain "thalevora" query served "no results" | Bing's bot-facing results fluctuated during the audit; treat as unstable, re-test in a browser |
| Yahoo Search | **No** | — | HTTP 500 on every query (server-side error, not a result) |
| DuckDuckGo | **No** | — | Bot challenge (image captcha) on both html and lite endpoints |
| Google AI Overviews | Not testable programmatically | — | Requires a logged-in consumer search session; no THALÉVORA content exists for it to cite in any case |
| ChatGPT Search | Not testable programmatically | — | No evidence of any THALÉVORA content in training/search corpora |
| Perplexity | **No** | — | HTTP 403 on search endpoint |
| Microsoft Copilot | Not testable programmatically | — | Backed by Bing index; Bing has homepage only |
| Other (startpage/mojeek/searxng-class) | Not pursued | — | Lower-value surfaces; revisit after registration |

> **Interpretation guard (per directive §2):** a search engine failing to display a result is
> **not** a confirmed deindexing event. No `noindex`, `robots.txt` block, or manual action
> exists on this site. The correct reading is "not yet discovered/indexed".

### 2.2 Exact-name query results

**THALÉVORA queries** (`"THALÉVORA" art`, `"THALÉVORA" art house Bahrain`, `THALEVORA thalevora.com`,
`"THALÉVORA" instagram`, baseline re-run `"THALÉVORA" art house Bahrain`):

- **Zero official results** in every accessible engine.
- Bing did surface two **Instagram posts** referencing "THALÉVORA HERITAGE COLLECTIONS"
  (BH-003 *The Soul of Muharraq* and BH-005 *The Courtyard of Memories*) — the only external
  trace of the brand found anywhere. Note: BH-005 is **not** in the published catalogue
  (published IDs are BH-001, BH-003, BH-008, JV-002, JV-003); this discrepancy is recorded
  for the founder and is a reason to keep social links unpublished until reconciled.

**J. VEYRA queries** (`"J. VEYRA" artist`, `J VEYRA artist`, `J. VEYRA Bahrain`, `J. VEYRA artworks`):

- **Zero results** in every accessible engine. Bing returned generic results for the letter
  "J" — no entity named VEYRA exists in any index. **No similarly-named artist collision was
  found**, which is favourable for future entity ownership.

### 2.3 Competing / colliding results (brand-name space)

| Entity | What it is | Where it appears |
|---|---|---|
| Halevora (halevora.com) | Creator marketing agency, Miami, FL | Google, strong SEO |
| Talevora (talevora.com) | Motor vehicle manufacturer, Nigeria | Google, LinkedIn, Crunchbase |
| Thalvora Exports (thalvoraexports.com) | Fruit/spice exporter, India | Google |
| Thalvora (LinkedIn) | International trade firm, Gurugram, India | Google, LinkedIn |
| thealvora.in ("ALVORA") | Consumer products, India | Bing |
| Telyvora (telyvora.com) | Coaching platform | Google |
| Talevora Club (talevoraclub.com) | Short-drama streaming | Google |
| Thalova (thalova.com) | Czech painter Hana Thalová | Google (fuzzy match for "THALÉVORA") |
| Thalassemia | Medical condition | Dominates partial-string matches |
| Bahrain art directories (Artmena, Exhibo, gallery listings) | Legitimate Bahrain art scene pages | Answer "Bahrain contemporary art" queries — the space THALÉVORA must enter |

**Incorrect associations:** none found *for* THALÉVORA (nothing is wrongly claiming to be
THALÉVORA). The risk is **eclipsing**: similar-name entities occupy the fuzzy-match space, so
exact-phrase ownership of "THALÉVORA" must be established by the official site + citations.

### 2.4 Indexing status summary

| Engine | thalevora.com pages indexed | Evidence |
|---|---|---|
| Google | **0 of 16** | `site:thalevora.com` returns no thalevora.com URLs |
| Bing | **0–1 of 16** (homepage observed at position 1 earlier on 1 Jan; `site:` shows none) | Bing SERP fetches; results fluctuated during the audit |
| DuckDuckGo | Unknown | Bot challenge |
| Yahoo | Unknown | HTTP 500 |
| AI engines | None observable | No content in any corpus to cite |

---

## 3. Root causes

1. **The site is days old.** Published 30–31 December 2026. Google itself documents that new
   sites typically take days to weeks to notice, longer without external links.
2. **Never registered with any webmaster platform.** No Google Search Console property, no
   Bing Webmaster submission — so no sitemap ping, no URL inspection, no crawl diagnostics,
   no way to *request indexing* (the single fastest lever available).
3. **Zero external authority.** No backlinks, no directory listings, no published social
   links (Instagram/Facebook intentionally unpublished per founder decision), no press. Google's
   own guidance lists "your site isn't linked to by other sites" as the first reason sites are
   missed.
4. **Prior DNS/HTTPS outages on the domain.** The domain history includes periods where the
   site was unreachable over HTTPS; crawlers that met failures early slow down or drop
   recrawl priority until trust is re-established.
5. **Name collision space.** Halevora/Talevora/Thalvora/Thalora-class entities and the word
   "thalassemia" occupy fuzzy matches; only exact-name ownership (site + citations + structured
   data + consistent NAP-style brand references) resolves this over time.
6. **No entity anchors elsewhere.** Nothing on the open web states "THALÉVORA = contemporary
   art house in Bahrain, official site thalevora.com" except the site itself.

---

## 4. Stage Two — Technical SEO audit

Audited 1 January 2027 against live production (script: `seo-audit.mjs`, 16 routes; results in
`evidence/search-visibility/seo-audit-final.txt`).

### 4.1 What was verified healthy (no change needed)

| Area | Result |
|---|---|
| HTTP status / redirects | 16/16 routes **200**, zero redirect chains; `www` → apex 301; `jitto-cmd.github.io/thalevora/` → canonical 301 (no duplicate content) |
| robots.txt | `User-agent: *` / `Allow: /` + `Sitemap: https://thalevora.com/sitemap.xml` — generated from the same canonical host as the sitemap (cannot drift) |
| XML sitemap | 16 URLs, exactly matching the 16 public routes; 404 page excluded; all eligible pages present; **no legitimate page removed** |
| Canonical host | 16/16 `https://thalevora.com` with trailing slash; `metadataBase` set |
| Indexability | 16/16 `index, follow`; no `noindex` anywhere; only the 404 page is noindex |
| H1 / headings | Exactly one H1 per page; H1→H2→H3 order consistent |
| Image alt text | 0 images missing alt across all pages |
| Open Graph | `og:title/description/image/url/type` present on all 16 |
| Twitter cards | `summary_large_image` + title/description/image on all 16 |
| `html lang` / charset / viewport | `en` / `utf-8` / `width=device-width` on all 16 |
| Mobile rendering | 390×844 emulation on 5 key routes: **no horizontal overflow**, viewport correct, single H1, layout intact (screenshots `mobile-*.png`) |
| Core Web Vitals (lab) | LCP 152–808 ms, CLS 0–0.005, FCP ≤ 740 ms, DCL ≤ 497 ms — all well inside "good" thresholds |
| Internal links | After fix: 21 unique internal links, **all 200** (was 2 problems — see 4.2) |

### 4.2 Issues found and disposition

| # | Finding | Severity | Disposition |
|---|---|---|---|
| 1 | Homepage meta description 351 chars (positioning statement) | Medium | **Fixed** — replaced with 162-char factual brand description |
| 2 | Two artwork meta descriptions 433 / 640 chars (full editorial statements) | Medium | **Fixed** — trimmed to 143 / 153 chars at sentence boundaries; full statements remain on-page |
| 3 | Two story meta descriptions 171 / 193 chars | Medium | **Fixed** — trimmed to 162 / 94 chars; full standfirsts remain on-page |
| 4 | Two story **titles** 70 / 80 chars (approved editorial title + ` — THALÉVORA` suffix) | Low | **Accepted, documented** — titles are approved content; directive forbids altering approved titles. Google truncates the tail; revisit only with founder approval |
| 5 | VisualArtwork JSON-LD in `works/[slug]/page.tsx` `generateMetadata` **never rendered** (Next Metadata API ignores a `jsonLd` key) | High | **Fixed** — structured data now renders as a `<script>` in the page body |
| 6 | Missing schema types: WebSite, WebPage, BreadcrumbList, Person, ProfilePage, VisualArtwork (rendered) | High | **Fixed** — see implementation report |
| 7 | Duplicate Organization JSON-LD visible in hydrated DOM | Low | **Documented** — static HTML (what crawlers read without JS) contains exactly one node; the second is React hydration re-emitting the identical node. Not a penalty risk; monitored |
| 8 | Broken internal link: artist credit slugified to `/artists/thalévora` → **404** (all house-work cards) | High | **Fixed** — artist links now resolve only to approved artist records; house credits render as plain text |
| 9 | Internal link `/artists/j-veyra` without trailing slash → **301** | Low | **Fixed** — trailing slash added |
| 10 | Artwork byline linked *every* work (including THALÉVORA house works) to `/artists/j-veyra/` | Medium (entity integrity) | **Fixed** — brand and artist entities now strictly separated (Stage 4 requirement) |

### 4.3 Duplicate content

- `jitto-cmd.github.io/thalevora/` 301s to `https://thalevora.com/` — single authoritative host.
- No `www` duplicate (301 to apex).
- No other alternate versions found. Canonical consolidation verified page-by-page.

---

## 5. Stage Seven — External digital authority (strategy)

### 5.1 What exists today

| Asset | Status | Search value |
|---|---|---|
| `instagram.com/thalevora` | **Exists** with THALÉVORA HERITAGE COLLECTIONS posts (BH-003, BH-005) | Highest-value known external signal; **links stay unpublished per founder decision** until profile URL and content (incl. BH-005 discrepancy) are confirmed |
| Facebook | Not found / unconfirmed | — |
| thalevora.com | Live, sitemap-ready | The entity anchor |
| Any directory / press / gallery listing | **None** | The main gap |

### 5.2 Recommended citation strategy (factual, no bought signals)

**Tier 1 — founder-controlled, do first (after webmaster registration):**
1. Confirm the official Instagram URL and the BH-005 catalogue discrepancy; then publish the
   Instagram link site-wide (footer + `site.json`) so the brand graph connects. A profile
   linking to the site and named "THALÉVORA" is the strongest available entity signal.
2. Keep every brand reference identical: **THALÉVORA** (accented) / THALEVORA (ASCII alt) /
   **J. VEYRA** / `https://thalevora.com` — same description wording as the site's
   `BRAND_DESCRIPTION` (used in structured data, llms.txt and future listings).

**Tier 2 — legitimate Bahrain listings (each requires founder approval and factual review):**
- Bahrain art/culture directories that list galleries and art spaces (e.g. Artmena,
  Exhibo-style artist directories, Bahrain cultural & creative directories) — only where a
  truthful "art house / artist" listing fits their criteria; **no fabricated exhibitions,
  representation or credentials**.
- Google Business Profile: only if/when a real physical address or service-area exists —
  **do not create one now** (no address may be invented).

**Tier 3 — earned authority (slow, compounding):**
- Editorial stories on thalevora.com are citable; pitch genuine stories (Bahrain pearling
  heritage, AI-assisted practice disclosure) to art publications **only when there is a real
  story to tell** — never paid or manufactured coverage.
- Artist profiles (J. VEYRA) can be claimed on platforms that allow the artist themselves to
  register — again, factual only.

**Explicitly prohibited per directive and honoured here:** bought backlinks, fake reviews,
manufactured press, fabricated gallery representation, directory spam, and publishing social
links before URL confirmation.

### 5.3 Expected effect

Tier 1 + webmaster registration address causes 2, 3 and 6 from §3; Tier 2 addresses cause 5;
time + crawl requests address cause 1; cause 4 resolves as crawlers re-crawl successfully.
**No ranking position or AI citation is promised.**

---

## 6. Evidence

- `evidence/search-visibility/seo-audit-final.txt` — full 16-route technical audit
- `evidence/search-visibility/stage9-results.txt` — acceptance run (8/8 scriptable checks pass)
- `evidence/search-visibility/core-web-vitals.txt` — lab CWV measurements
- `evidence/search-visibility/jsonld-dom-dump.txt` — structured data per key page (live DOM)
- `evidence/search-visibility/01–06-*.png` — production page screenshots
- `evidence/search-visibility/mobile-*.png` — 390×844 mobile rendering checks
- Search queries and SERP observations are tabulated in §2 with their access status

---

## 7. Related deliverables

- `THALEVORA_SEO_IMPLEMENTATION_REPORT.md` — changes implemented, files modified, validation
- `THALEVORA_AI_DISCOVERABILITY_REPORT.md` — Stage 6 crawler policy + llms.txt + AI surfaces
- `THALEVORA_SEARCH_INDEXING_REGISTER.md` — Stage 8 webmaster instructions, Stage 9 checks,
  search monitoring baseline, outstanding founder actions

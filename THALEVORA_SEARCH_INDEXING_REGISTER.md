# THALÉVORA — Search Indexing Register

**Directive:** Global Search Visibility & AI Discoverability Programme — Stages 8 and 9
**Date:** 1 January 2027
**Canonical domain:** https://thalevora.com
**Overall classification: B — IMPLEMENTED, INDEXING IN PROGRESS**
(technical work complete and verified; search engines still processing; webmaster registration
awaits founder action — classification A cannot be claimed until it is done)

---

## 1. Page indexing register (verified live, 1 January 2027)

All 16 pages: HTTP 200 · canonical `https://thalevora.com…` · `index, follow` · in sitemap ·
unique title · meta description 70–170 chars · OG + Twitter cards · alt text complete.

| # | URL | Title (len) | Desc (len) | JSON-LD | In sitemap | Google | Bing |
|---|---|---|---|---|---|---|---|
| 1 | `/` | THALÉVORA — A WORLD OF ART. A WORLD OF STORIES. (47) | 162 | Org, WebSite, WebPage, Breadcrumb | ✅ | Not indexed | Observed pos. 1 earlier / fluctuating |
| 2 | `/works/` | Works — THALÉVORA (17) | 107 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 3 | `/stories/` | Stories — THALÉVORA (19) | 110 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 4 | `/artists/` | Artists — THALÉVORA (19) | 115 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 5 | `/certificates/` | Certificates — THALÉVORA (24) | 125 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 6 | `/enquire/` | Enquire — THALÉVORA (19) | 168 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 7 | `/privacy/` | Privacy — THALÉVORA (19) | 117 | + WebPage, Breadcrumb | ✅ | Not indexed | Not indexed |
| 8 | `/artists/j-veyra/` | J.VEYRA — THALÉVORA (19) | 169 | Org, WebSite, **Person, ProfilePage**, Breadcrumb | ✅ | Not indexed | Not indexed |
| 9 | `/works/the-pearl-legacy/` | The Pearl Legacy — THALÉVORA (28) | 118 | **VisualArtwork**, Breadcrumb | ✅ | Not indexed | Not indexed |
| 10 | `/works/the-soul-of-muharraq/` | The Soul of Muharraq — THALÉVORA (32) | 109 | **VisualArtwork**, Breadcrumb | ✅ | Not indexed | Not indexed |
| 11 | `/works/the-golden-harvest/` | The Golden Harvest — THALÉVORA (30) | 121 | **VisualArtwork**, Breadcrumb | ✅ | Not indexed | Not indexed |
| 12 | `/works/j-veyra-still-waiting-still-here/` | Still Waiting, Still Here — J. VEYRA (48) | 143 | **VisualArtwork** (creator Person→artist URL), Breadcrumb | ✅ | Not indexed | Not indexed |
| 13 | `/works/j-veyra-the-beauty-of-having-lived/` | The Beauty of Having Lived — J. VEYRA (49) | 153 | **VisualArtwork** (creator Person→artist URL), Breadcrumb | ✅ | Not indexed | Not indexed |
| 14 | `/stories/introducing-thalevora/` | …(70)* | 162 | Article, Breadcrumb | ✅ | Not indexed | Not indexed |
| 15 | `/stories/the-island-of-pearls/` | …(80)* | 94 | Article, Breadcrumb | ✅ | Not indexed | Not indexed |
| 16 | `/stories/how-to-read-a-fine-art-print-certificate/` | …(52) | 153 | Article, Breadcrumb | ✅ | Not indexed | Not indexed |

\* Two story titles exceed 65 chars (approved editorial title + brand suffix). Accepted and
documented; approved titles were not altered.

**Sitemap status:** `https://thalevora.com/sitemap.xml` — 200, 16 URLs, exactly matching the
16 public routes, generated at build from the same canonical host as robots.txt. 404 page
excluded. No eligible page missing, no page removed.
**robots.txt status:** `https://thalevora.com/robots.txt` — `User-agent: *` / `Allow: /` +
sitemap reference. Unchanged pending founder crawler-policy decision.

---

## 2. Stage Eight — Google Search Console: FOUNDER INSTRUCTIONS

**Status: NOT REGISTERED. No verification has been claimed or performed.** Account sign-in
and DNS access are founder-held; the steps below are prepared and waiting.

> Prerequisite: a Google account the founder controls.

1. Open **https://search.google.com/search-console** and sign in.
2. Click **Add property** → choose **Domain** → enter `thalevora.com`
   (Domain properties cover `www`, all subdomains and both protocols — this is the correct
   choice for the canonical-domain requirement).
3. Google shows a **DNS TXT record**. Add it at the DNS provider hosting thalevora.com's
   records (the same DNS zone that holds the existing website/email records).
   ⚠️ **Add only the new TXT record — do not modify or remove any existing records**
   (email, website, TruzBiz-related records must stay untouched).
4. Back in Search Console, click **Verify**. (If the founder prefers, I can instead prepare
   an HTML-meta verification method — that is a small code change I will make only on
   request.)
5. Once verified: **Sitemaps** → enter `https://thalevora.com/sitemap.xml` → **Submit**.
6. **URL Inspection** → enter `https://thalevora.com/` → **Request indexing** (start with the
   homepage; Google allows roughly 10 requests/day).
7. Then request indexing for priority pages, in this order:
   `/artists/j-veyra/`, the 5 artwork pages, `/works/`, `/stories/`, `/artists/`.
8. Re-check the **Pages (indexing)** report after a few days for crawl errors or exclusions.
9. Leave the property open for monitoring; no further code changes are needed for this.

**What this unlocks:** sitemap submission (immediately discoverable to Google), URL
inspection (actual per-page index status instead of inference), crawl-error diagnostics, and
indexing requests — the fastest available route out of "0 pages indexed".

---

## 3. Stage Eight — Bing Webmaster Tools: FOUNDER INSTRUCTIONS

**Status: NOT REGISTERED. No verification has been claimed or performed.**

1. Open **https://www.bing.com/webmasters/** and sign in (Microsoft account).
2. Recommended first attempt: choose **Import your site from Google Search Console** — after
   step 2 above is complete this imports ownership + sitemap in one action.
3. Otherwise: **Add your site** → `https://thalevora.com` → verify by one of:
   - **XML file:** I will place Bing's verification file in `public/` and redeploy — on
     request only; or
   - **Meta tag:** I will add the verification meta tag to the layout — on request only; or
   - **DNS TXT:** same caution as above — add, never modify existing records.
4. **Submit sitemap:** `https://thalevora.com/sitemap.xml`.
5. Use **URL Submission** (now IndexNow-backed) to submit all 16 URLs — Bing processes these
   faster than passive discovery.
6. Check **URL Submission / Crawl stats** for errors over the following days.

**Honesty note:** Bing already shows the homepage intermittently (observed at position 1 for
"thalevora" on 1 January 2027), so discovery has begun; registration converts this into
monitored, subpage-level indexing.

---

## 4. Stage Nine — Acceptance testing (12 required checks)

Automated run against live production: `evidence/search-visibility/stage9-results.txt`.

| # | Check | Result | Evidence / note |
|---|---|---|---|
| 1 | Homepage crawlable and indexable | ✅ **PASS** | HTTP 200, `meta robots: index, follow`, in sitemap |
| 2 | Correct canonical domain | ✅ **PASS** | 16/16 canonicals `https://thalevora.com…`; www + github.io 301 to apex |
| 3 | Valid sitemap with all eligible public pages | ✅ **PASS** | 200, 16 URLs = 16 routes, nothing missing, nothing extra |
| 4 | No unintended noindex directives | ✅ **PASS** | Zero noindex on all 16 pages (404 page correctly noindex, not in sitemap) |
| 5 | No broken internal links | ✅ **PASS** | 21/21 unique internal links return 200 (fixed: former 404 `/artists/thalévora`, 301 `/artists/j-veyra`) |
| 6 | Structured data valid | ✅ **PASS** (internal) | Every node parses, `@context: schema.org`, expected types on every page; external validator clicks prepared for founder (SEO report §4.2) |
| 7 | Brand and artist identities clearly distinguished | ✅ **PASS** | House works: Organization creator, plain-text credit, no link to J. VEYRA. Artist works: Person creator with profile URL. Person/ProfilePage expose no private identity fields |
| 8 | Artwork pages independently discoverable | ✅ **PASS** | 5/5: 200, unique titles, 70–170 char descriptions, canonicals, VisualArtwork, breadcrumb, artist/collection links |
| 9 | Google Search Console verification | ⏳ **PENDING FOUNDER** | Instructions §2; **not claimed** |
| 10 | Bing Webmaster verification | ⏳ **PENDING FOUNDER** | Instructions §3; **not claimed** |
| 11 | AI crawler accessibility documented | ✅ **PASS** | Full matrix + policy options in AI discoverability report §1–3; robots.txt unchanged pending founder decision |
| 12 | Search-result monitoring baseline recorded | ✅ **PASS** | §5 below |

**Score: 10 of 12 complete; checks 9–10 await founder action.**

---

## 5. Search monitoring baseline (1 January 2027)

Measured separately for brand and artist, per directive §9.

### 5.1 THALÉVORA (brand)

| Engine / surface | Query | Result |
|---|---|---|
| Google | `site:thalevora.com` | **No thalevora.com results** |
| Google | `"THALÉVORA"` art / art house / Bahrain | **No official results** — only similar-name entities (Halevora, Talevora, Thalvora, Thalova…) |
| Bing | `thalevora` | Homepage **position 1** (observed earlier 1 Jan); later fetch served "no results" — unstable bot-facing results, re-test in browser |
| Bing | `site:thalevora.com` | No results |
| Bing | `"THALÉVORA" art` | No official results (Instagram posts appeared for the `"THALÉVORA" instagram` query) |
| DuckDuckGo | any | Inaccessible (bot challenge) |
| Yahoo | any | Inaccessible (HTTP 500) |
| AI surfaces (AI Overviews, ChatGPT, Perplexity, Copilot) | any | No presence observable; Perplexity 403; others not programmatically testable |

### 5.2 J. VEYRA (artist — measured separately)

| Engine / surface | Query | Result |
|---|---|---|
| Google | `"J. VEYRA"` artist / Bahrain / artworks | **Zero results** |
| Bing | `"J. VEYRA"` | No entity results (generic "J" results only) |
| Any AI surface | `J. VEYRA artist` | No presence observable |
| Note | — | **No similarly-named artist collision exists** — favourable for owning the name |

**Baseline summary:** Google 0/16 pages, Bing ~0–1/16 (homepage, fluctuating), AI citations
0. **No ranking or citation is promised**; this table is the comparison point for future
re-measurement.

**Monitoring cadence (recommended):** re-run both baselines weekly for 8 weeks after
webmaster registration; record any change in this file's next revision.

---

## 6. Outstanding founder actions (consolidated)

| # | Action | Unblocks | Report ref |
|---|---|---|---|
| 1 | Google Search Console registration + sitemap submission | Checks 9, fastest indexing | §2 |
| 2 | Bing Webmaster registration + sitemap submission | Check 10, Bing/Copilot indexing | §3 |
| 3 | Crawler policy decision (Option A recommended; robots.txt unchanged meanwhile) | Check 11 closure | AI report §3 |
| 4 | Confirm official Instagram URL + resolve BH-005 catalogue discrepancy; then publish social links | External entity signals | Audit §5.1–5.2 |
| 5 | Confirm `hello@thalevora.com` mailbox operational status (pre-existing pending item) | Publishing mailto/contacts consistently | content-audit pending list |
| 6 | Optional: run external structured-data validators (one click each) | Independent structured-data confirmation | SEO report §4.2 |
| 7 | Optional: request Google/Bing verification artifacts from me (meta tag / verification file) if DNS TXT is undesirable | Alternative verification paths | §2–3 |

---

## 7. Final classification

> **B — IMPLEMENTED, INDEXING IN PROGRESS.**
>
> Technical SEO, sitemap, structured data, llms.txt and internal linking are implemented and
> verified against production (10 of 12 acceptance checks pass; the 2 pending checks are
> founder-account actions). Search engines have not yet indexed the site; Google 0/16,
> Bing homepage-only and fluctuating. Classification A is available once GSC and Bing
> verification are completed and independently confirmed. Classification C does not apply:
> no material crawlability, indexing or technical defect remains.

**Final objective status:** THALÉVORA and J. VEYRA are now *unambiguously identifiable* by
any crawler or AI system that reaches the site (complete entity structured data, consistent
brand description, artist/brand separation, `llms.txt`). *Discoverability* through external
engines now depends on the founder actions above plus natural indexing time — no immediate
ranking or guaranteed AI citation is claimed.

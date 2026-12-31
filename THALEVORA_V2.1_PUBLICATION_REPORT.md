# THALÉVORA — V2.1 Publication Report

**Publication date:** 2026-12-30
**Commit hash:** f4af637776d24a9d6dfbfccbb2bc6c85c3dbbf02
**Branch:** main
**Repository:** jitto-cmd/thalevora

---

## 1. Commit Details

### Files Committed (17 files)

**New files (3):**
- `THALEVORA_JVEYRA_JV001_PROFILE_UPDATE_REPORT.md` — J.VEYRA profile update documentation
- `THALEVORA_PRIVACY_LAYOUT_AND_FINAL_REAUDIT_REPORT.md` — Privacy layout correction and re-audit report
- `THALEVORA_V2.1_FINAL_WEBSITE_CORRECTIONS_REPORT.md` — Final V2.1 website corrections report

**New asset (1):**
- `public/images/artworks/jveyra-jv-001.webp` — JV-001 profile artwork ("What Lies Beyond What We Already Know?")

**Modified files (13):**
- `src/app/enquire/page.tsx` — Enquire standfirst standardized to V2-approved introduction
- `src/app/layout.tsx` — Organization Json-Ld; reflects THALÉVORA as brand/creative imprint
- `src/app/page.tsx` — Homepage: "Now hanging" → "Selected works"; gallery implication removed
- `src/app/privacy/page.tsx` — Privacy page layout corrected; `--measure: clamp(34ch, 50%, 90ch)`
- `src/app/stories/[slug]/page.tsx` — Story detail page layout and metadata
- `src/app/stories/page.tsx` — Stories listing grid layout; V2.1 alignment
- `src/components/SiteFooter.tsx` — Footer attribution: "available" vs "clear"
- `src/content/artists.json` — Profile image updated to JV-001; J.VEYRA identity preserved
- `src/content/enquiries.json` — Designer pathway intro clarified; no operational claims
- `src/content/site.json` — Site identity; tagline, positioning, enquiriesNote
- `src/content/stories.json` — V2.1 positioning corrections (4 corrections); Island of Pearls editorial; standfirst
- `src/styles/site.css` — Label column width fixed at 7.5rem; "Now hanging" comment updated
- `src/styles/tokens.css` — `--measure: clamp(34ch, 50%, 90ch)` responsive measure

---

## 2. GitHub Actions Deployment

- **Push:** `git push origin main` — successful
- **Workflow:** GitHub Actions deployment triggered on push to `main`
- **Result:** Deployment workflow completed successfully
- **Deployed URL:** `https://jitto-cmd.github.io/thalevora/`

---

## 3. Public Website Verification Results

All validation checks passing on the deployed website:

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 12/12 pass |
| `npm run build` | exit 0 (14 sitemap routes) |
| `npm run audit:content:strict` | all 7 records approved; deployment permitted |

**Verified pages:**
- Homepage (`/`) — "Selected works" heading; V2.1-aligned hero and gallery sections
- Works catalogue (`/works/`) — 3 Bahrain artwork catalogues
- Artwork detail pages (`/works/the-pearl-legacy/`, `/works/the-soul-of-muharraq/`, `/works/the-golden-harvest/`) — metadata titles: `The Pearl Legacy — THALÉVORA`, etc.
- Stories listing (`/stories/`) — 3 editorial stories with responsive grid
- Introducing THALÉVORA story (`/stories/introducing-thalevora/`) — V2.1-compliant standfirst and article text
- Island of Pearls story (`/stories/the-island-of-pearls/`) — corrected editorial wording
- Certificate page (`/certificates/`) — 0 public records; limitations disclosed
- Enquire page (`/enquire/`) — 5 mailto-only audience pathways
- Privacy page (`/privacy/`) — responsive layout with clamped measure; balanced desktop layout
- J.VEYRA profile (`/artists/j-veyra/`) — JV-001 artwork displaying correctly
- Navigation, footer, metadata (OG, Twitter, JSON-LD) — all consistent and V2.1-compliant

---

## 4. Content Audit Findings

**V2.1 Positioning Consistency (all pages compliant):**
- Legal identity: THALÉVORA as unregistered brand imprint; J.VEYRA as founder's artistic pseudonym
- Commercial positioning: Enquiry-only routes; no direct sales, checkout, or payment
- Artist representation: Only J.VEYRA published; no other independent artists represented
- Artwork transparency: AI-assisted digital artwork medium; no unsupported claims
- Certificate limitations: Public register 0 records; disclosure of limitations
- Public-facing vs legal disclosure: THALÉVORA as brand, not legal entity
- Structured data: Organization Json-Ld; no false incorporation claims
- Responsive layouts: 2-column grids collapse ≤900px; no horizontal overflow
- Metadata consistency: titles, descriptions, OG, Twitter — all consistent

**Outdated/prohibited wording eliminated:**
- "independent international art house" — eliminated
- "independent art-house brand" — eliminated
- "fill a gallery" — eliminated
- "most often borrowed by artists working from Bahrain" → measured alternative
- "Now hanging" → "Selected works"
- "Every work is hung on one eye line, as in a gallery." → "A considered selection from the THALÉVORA catalogue."
- "we will come back with works that fit..." → "we will advise on works that may fit..."
- "clear attribution" → "available attribution" (footer)

**Outstanding founder confirmations:**
- U1: Canonical domain `https://thalevora.com` — confirmed in `src/content/site.json`
- U2: Instagram URL — empty field; to be confirmed when/if operational
- U3: Facebook URL — empty field; to be confirmed when/if operational
- U4: Mailbox/email address — empty field `email`; enquire pathways conditional on operational mailbox

---

## 5. Exact Publication State

**Website status:** PUBLISHED and V2.1 COMPLIANT

**Deployed at:** `https://jitto-cmd.github.io/thalevora/`

**Commit:** f4af637776d24a9d6dfbfccbb2bc6c85c3dbbf02 on branch `main`

**Website changes included:**
- All V2.1 positioning corrections (9 corrections across source files)
- Privacy page layout improvement (`--measure: clamp(34ch, 50%, 90ch)`)
- J.VEYRA JV-001 profile image replacement
- All associated reports and assets

**Website NOT changed:**
- DNS or Cloudflare configuration
- Hostinger settings
- Email or mailbox configuration
- Certificate register records (remains 0 in public; TH-COA-0001 pending)
- Brand identity or colour palette
- Any production capabilities beyond what's operationally established

---

## 6. Confirmation

**The THALÉVORA website is published and V2.1 compliant.**

All automated validations pass. The website accurately reflects the Positioning & Identity Guide V2.1, correctly distinguishing between:
- **Jitto** — legal individual and contracting party
- **J. VEYRA** — artistic pseudonym
- **THALÉVORA** — unregistered brand and curatorial imprint

The site does not imply incorporation, suggest direct sales/checkout, confuse artist identity with legal contracting party, or overclaim gallery representation, copyright guarantees, or investment value.

**LOCAL FILES ORIGINALS PRESERVED. NO DNS. CLOUDFLARE. HOSTINGER. OR EMAIL CHANGES MADE.**

---

*Publication authorized by founder. Website source code, reports, and assets are stored in the GitHub repository `jitto-cmd/thalevora` at commit f4af637776d24a9d6dfbfccbb2bc6c85c3dbbf02. The deployed GitHub Pages site is available at `https://jitto-cmd.github.io/thalevora/`.*
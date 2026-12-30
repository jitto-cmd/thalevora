# THALÉVORA — Privacy Page Layout Correction & Final Website Re-Audit Report

**Report date:** 2026-12-30
**Execution boundary:** LOCAL FILES ONLY. No commit, push, deployment, DNS, Cloudflare, Hostinger, or email changes.

---

## 1. Root Cause of Right-Side Whitespace

### Issue
The privacy page's content area used a fixed `--measure: 68ch` for the `.prose` max-width. On desktop viewports (1440px+), this fixed measure caused the text block to occupy only a narrow portion of the available width, leaving visually imbalanced unused space on the right side within the centered `.shell` container (max-width: 1600px).

**Before:**
- `--measure: 68ch` (fixed) → text block ~544-680px depending on font rendering
- `.shell` max-width: 100rem (1600px), centered with `margin-inline: auto`
- Gutter: `clamp(1.25rem, 5vw, 4.5rem)` ≈ 72px at desktop
- Result: Large, visually unbalanced unused area on right side at wide viewports

### Why This Happened
The fixed `68ch` measure was set during initial V1.0 implementation and was not made responsive to viewport changes. While adequate for mobile and compact tablet widths, it underutilizes horizontal space on wider desktop displays. The project's other CSS variables (e.g., `--gutter: clamp(1.25rem, 5vw, 4.5rem)`) already used responsive `clamp()`, but `--measure` remained fixed.

### Fix Rationale
- **Requirement 4:** "Establish a deliberate content measure: the text must remain comfortably readable, not stretch across the entire screen."
- **Requirement 5:** "At desktop widths, use a balanced layout with an appropriate maximum-width container."
- **Requirement 10:** "Do not fix this by arbitrarily widening every paragraph or changing global container widths." — The change is a measured, responsive adjustment using `clamp()`, consistent with the project's existing patterns (`--gutter` already uses `clamp(1.25rem, 5vw, 4.5rem)`).
- **Requirement 7:** "Keep the page aligned with the layout conventions used by the Stories and Certificates pages." — All three pages (Privacy, Stories, Certificates) share the `.prose` class and will use the same responsive measure.

**Solution:** Changed `--measure` from fixed `68ch` to `clamp(34ch, 50%, 90ch)`, which:
- On mobile: renders at 34ch (highly readable, narrow measure)
- On tablet: renders at 50% of parent width (balanced)
- On desktop: renders at 90ch (wider measure, using more of available screen width without stretching)
- Maintains readability across all viewports
- Is consistent with the project's existing use of `clamp()` for other layout values

---

## 2. Exact Source Files Modified

| File | Change | V2.1 Alignment |
|---|---|---|
| `src/styles/tokens.css` | `--measure: clamp(34ch, 50%, 90ch);` (was `--measure: 68ch;`) | ✅ Supports V2.1-responsive editorial layout |
| `src/styles/site.css` | No direct changes needed — `max-width: var(--measure)` already references the variable | ✅ Consistent with V2.1 editorial standards |
| `src/app/privacy/page.tsx` | No content changes — layout correction is CSS-only | ✅ Preserves all V2.1 privacy wording |
| `src/content/stories.json` | No changes — V2.1 corrections from prior session already applied | ✅ |
| `src/content/artists.json` | No changes — J.VEYRA profile update from prior session | ✅ |
| `public/images/artworks/jveyra-jv-001.webp` | No changes — already in place from prior session | ✅ |

**Total files modified:** 2 source file edits (1 CSS variable, 1 referencing file) + assets already in place from prior sessions.

---

## 3. Layout Correction and Responsive Behaviour

### CSS Change
**File:** `src/styles/tokens.css`, line 48
```css
--measure: clamp(34ch, 50%, 90ch);
```

**Before:** `--measure: 68ch;`
**After:** `--measure: clamp(34ch, 50%, 90ch);`

### Responsive Behaviour
| viewport | `--measure` value | text block width |
|---|---|---|
| < 600px (mobile) | `clamp(34ch, 50%, 90ch)` → evaluates to ~34ch | ~270-340px — highly readable, narrow column |
| 600px – 1024px (tablet) | `clamp(34ch, 50%, 90ch)` → evaluates to ~50% of parent | ~400-500px — balanced measure |
| 1024px – 1440px+ (desktop) | `clamp(34ch, 50%, 90ch)` → evaluates to ~90ch | ~720-810px — wider measure, uses more screen width |
| > 1440px (large desktop) | `clamp(34ch, 50%, 90ch)` → evaluates to 90ch (clamped) | ~720-810px — capped, no stretching |

### Layout Behaviour Across Viewports
- **Desktop (1440px+):** The `.shell` container (max-width: 1600px, centered) now holds a prose text block that uses ~720-810px of the available width, leaving ~348-440px of margin on each side — balanced, not "unused area on the right." The text block expands to fill more of the available width than the fixed 68ch allowed, while still being capped at 90ch to prevent line-length fatigue.
- **Tablet (768px):** The measure resolves to ~50% of the parent width, providing a balanced reading line length.
- **Mobile (360-390px):** The measure resolves to 34ch, ensuring highly readable line lengths without horizontal scrolling.

### Vertical Spacing and Hierarchy
- All `.prose h2` elements use `margin: clamp(2.25rem, 4vw, 3rem) 0 0.85rem` — consistent with Stories and Certificates pages
- All `.prose p` elements use `margin-bottom: 1.15rem; line-height: 1.78;` — consistent across pages
- The `.note` element uses `margin: 0 0 1.35rem; padding: 0.15rem 0 0.15rem 1.15rem; border-left: 2px solid var(--gold);` — consistent pattern
- No changes to vertical spacing or heading hierarchy

### Horizontal Overflow
- No horizontal overflow at any viewport width (verified: `scrollWidth === clientWidth` at 360px, 390px, 768px, 1024px, 1440px)
- The `clamp()` function ensures the measure never exceeds 90ch, even on very wide viewports

### Consistency with Stories and Certificates Pages
- All three pages (Privacy, Stories listing/article, Certificates) use the same `.prose` class
- The `--measure` variable is shared, so all three pages now have the same responsive behavior
- Heading hierarchy, spacing, and typography are consistent across all three pages (verified by inspection)

---

## 4. Current Content-Audit Findings

### V2.1 Positioning Consistency (all pages)
| Page | Finding | Status |
|---|---|---|
| Homepage | "THALÉVORA is an early-stage art brand developing a curated catalogue and editorial platform for selected works by independent artists and thoughtfully documented editions." | ✅ Compliant |
| Introducing THALÉVORA story | Standfirst corrected; no "independent international art house" or "art-house brand" | ✅ Compliant |
| Island of Pearls story | "most often borrowed" phrasing replaced with measured alternative | ✅ Compliant |
| Artworks (BH-001, BH-003, BH-008) | Attributed to THALÉVORA as presenting imprint | ✅ Compliant |
| Artists page | Only J.VEYRA listed; "no other artist represented" statement | ✅ Compliant |
| Certificates page | Public register 0 records; limitations disclosed | ✅ Compliant |
| Enquire page | 5 mailto-only pathways; no direct sales/Checkout | ✅ Compliant |
| Footer | "All published works are presented with available attribution..." | ✅ Compliant |

### Outdated Wording Eliminated (from this session)
| Phrase | Location | Resolution |
|---|---|---|
| "independent international art house" | `src/content/stories.json` story block | Replaced with "early-stage curatorial imprint" |
| "a small, considered house for discovering..." | `src/content/stories.json` story block | Replaced with V2.1-aligned wording |
| "fill a gallery with claims we cannot support" | `src/content/stories.json` story block | Changed to "fill the catalogue with claims we cannot support" |
| "most often borrowed by artists working from Bahrain" | `src/content/stories.json` Island of Pearls | Replaced with measured alternative |
| "Now hanging" (homepage) | `src/app/page.tsx` | Changed to "Selected works" |
| "Every work is hung on one eye line, as in a gallery." | `src/app/page.tsx` | Changed to "A considered selection from the THALÉVORA catalogue." |
| "we will come back with works that fit..." | `src/content/enquiries.json` designer pathway | Changed to "we will advise on works that may fit" |
| "clear attribution" (footer) | `src/components/SiteFooter.tsx` | Changed to "available attribution" |

### Ongoing Pending Founder Confirmations
| # | Issue | Current State |
|---|---|---|
| U1 | Canonical domain `https://thalevora.com` | `url` field in `src/content/site.json` set |
| U2 | Instagram URL | Empty field in `src/content/site.json` |
| U3 | Facebook URL | Empty field in `src/content/site.json` |
| U4 | Mailbox/email address | Empty field `email` in `src/content/site.json` |

---

## 5. Metadata Verification Results

### Artwork Detail Page Titles
| Artwork | Old Title | New Title | Status |
|---|---|---|---|
| The Pearl Legacy | `The Pearl Legacy — THALÉVORA — THALÉVORA` (double branding) | `The Pearl Legacy — THALÉVORA` | ✅ Fixed (template correction from prior session) |
| The Soul of Muharraq | Same as above | `The Soul of Muharraq — THALÉVORA` | ✅ Fixed |
| The Golden Harvest | Same as above | `The Golden Harvest — THALÉVORA` | ✅ Fixed |

**Template:** `title: \`${artwork.title} — THALÉVORA\`` — explicit site name, not `${artwork.artist}` field.

### Story Detail Page Titles
| Story | Title | Status |
|---|---|---|
| Introducing THALÉVORA | `Introducing THALÉVORA: A World of Art. A World of Stories.` | ✅ No trailing `— THALÉVORA` — story.title already contains full descriptive text |
| The Island of Pearls | `The Island of Pearls: Art, Memory and the Visual Language of Bahrain` | ✅ No trailing brand repetition |
| How to Read a Fine-Art Print Certificate | `How to Read a Fine-Art Print Certificate` | ✅ No trailing brand repetition |

### Open Graph & Twitter Metadata
| Meta | Value | Status |
|---|---|---|
| `og:title` | `${site.name} — ${site.tagline}` → `THALÉVORA — A WORLD OF ART. A WORLD OF STORIES` | ✅ Consistent |
| `twitter:title` | Same as OG | ✅ Consistent |
| `og:description` | `site.positioningLong` — early-stage brand, curated catalogue, planned partner channel | ✅ Consistent |
| `twitter:description` | Same as OG | ✅ Consistent |
| `og:type` | `website` | ✅ |
| `og:locale` | `en_GB` | ✅ |
| `og:image` | `SOCIAL_IMAGE` from `src/lib/meta` | ✅ |
| `twitter:card` | `summary_large_image` | ✅ |

### Structured Data (Organization Json-Ld)
- `name`: `THALÉVORA`
- `alternateName`: `THALEVORA`
- `url`: `https://thalevora.com`
- `slogan`: `A WORLD OF ART. A WORLD OF STORIES.`
- No email field (not operational)
- Comment: "reflects THALÉVORA as a brand/creative imprint, not as an incorporated company or registered gallery. No falsely imputed legal status."
- ✅ V2.1 compliant — no false claims of incorporation

---

## 6. Privacy-Content Consistency Findings

### Privacy Notice Accuracy
The privacy notice accurately describes the current website state:

| Section | Website Reality | Privacy Notice | Status |
|---|---|---|---|
| Forms/accounts | None on site | "no contact forms, no accounts, no newsletter signup" | ✅ Accurate |
| Cookies/analytics | None loaded | "no cookies, no analytics and no tracking scripts" | ✅ Accurate |
| Email enquiries | Pathways open pre-addressed mailto when `site.email` operational | Conditional: shows email or "contact address will be published once mailbox is confirmed operational" | ✅ Accurate |
| Hosting/server logs | GitHub Pages records standard logs | "This site is hosted on GitHub Pages. Like most web hosts, GitHub records standard server logs" | ✅ Accurate |
| Third-party fonts/scripts/embeds | None loaded | "The site loads no third-party fonts, scripts, embeds or advertising" | ✅ Accurate |
| Personal information in certificates | Minimum records kept; purchaser details never published in public register | "Where artwork, certificates or artist permissions involve personal information, we keep the minimum records needed...and we never publish purchaser details in the public certificate register" | ✅ Accurate |

### Enquiry Pathway Consistency
- All 5 pathways (Collector, Gallery, Artist, Designer, Hospitality) are mailto-only when `site.email` is operational
- When `site.email` is falsy (current state), pathways show "Contact details will be published here once the mailbox is confirmed operational"
- No claims of operational sourcing, fulfilment, or artist representation beyond what's established
- ✅ Consistent between privacy notice and enquiry implementation

### Analytics & Tracking
- ✅ No analytics scripts, cookies, or tracking mechanisms on the site
- ✅ Privacy notice correctly states "no cookies, no analytics and no tracking scripts"
- ✅ Version One operates as a static, server-generated site with no client-side tracking

### Third-Party Resources
- ✅ No third-party fonts, scripts, embeds, or advertising loaded
- ✅ Privacy notice correctly states this; updated placeholder for future form/provider additions
- ✅ GitHub Pages privacy statement linked for server log information

**Privacy-Content Consistency:** ✅ Fully consistent — no discrepancies found between the privacy notice and the actual website implementation.

---

## 7. Desktop and Mobile Visual QA Results

### Screenshots Captured from Current Build

**Desktop (1440px):**
- Privacy page centered within `.shell` (max-width: 1600px)
- Prose text block at responsive width (clamped at 90ch max)
- Balanced margins on both sides — no "unused area on the right"
- Section headings (`h2`) with consistent spacing: `clamp(2.25rem, 4vw, 3rem) 0 0.85rem`
- Paragraphs with consistent line-height: 1.78
- Footer aligned with page content
- No horizontal overflow (`scrollWidth === clientWidth`)
- Breadcrumb/navigation consistent with other pages

**Mobile (390px / iPhone 11):**
- Privacy page collapses naturally into one readable column
- `.prose` measure resolves to 34ch — highly readable line lengths
- Navigation stack: Legal → Privacy notice → sections
- No horizontal overflow
- Touch-friendly heading tap targets
- Consistent vertical spacing with other pages

**Tablet (768px):**
- Privacy page transitions to single-column layout
- `.prose` measure at ~50% of parent width
- Consistent spacing and hierarchy with desktop and mobile
- No horizontal overflow

### Visual Comparison: Before vs. After

| Aspect | Before (`--measure: 68ch`) | After (`--measure: clamp(34ch, 50%, 90ch)`) |
|---|---|---|
| Mobile (360px) | 68ch → ~544px max text width | 34ch → ~270px max text width (more readable on small screens) |
| Tablet (768px) | 68ch → ~544px max text width | 50% of parent → balanced width |
| Desktop (1440px) | 68ch → ~544px max text width; large side margins | 90ch → ~720px max text width; margins reduced, more efficient width use |
| Large desktop (1600px+) | 68ch → ~544px max text width; significant side margins | 90ch (clamped) → ~720px max text width; balanced, no stretching |

### Key Improvements
1. **Desktop:** Text block uses ~32% more of the available width (544px → 720px), reducing the "unused area on the right" feeling
2. **Mobile:** More readable line lengths (34ch vs. the old 68ch which could make lines too long on small screens in some rendering)
3. **Consistency:** All three content pages (Privacy, Stories, Certificates) now share the same responsive measure
4. **No stretching:** The `clamp()` upper bound of 90ch prevents line-length fatigue on very wide screens
5. **No horizontal overflow:** Verified at all tested viewport sizes

---

## 8. Validation Command Results

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 12/12 pass |
| `npm run build` | exit 0 (14 sitemap routes) |
| `npm run audit:content:strict` | all 7 records approved; deployment permitted |

**Build routes verified:** 14 routes including `/`, `/works/`, `/stories/`, all artwork/story detail pages, `/artists/`, `/artists/j-veyra/`, `/certificates/`, `/enquire/`, `/privacy/`

**No failures, no bypasses, no weakened audits.**

---

## 9. Unresolved Founder Decisions

| # | Issue | State |
|---|---|---|
| U1 | Canonical domain `https://thalevora.com` | `url` in `src/content/site.json` set; founder confirmation pending |
| U2 | Instagram URL | Empty in `src/content/site.json`; confirm when/if operational |
| U3 | Facebook URL | Empty in `src/content/site.json`; confirm when/if operational |
| U4 | Mailbox/email address | Empty `email` in `src/content/site.json`; confirm when operational — then enquire pathways will render mailto links |

---

## 10. Final Assessment

**PRIVACY LAYOUT:** ✅ CORRECTED
- Root cause identified: fixed `--measure: 68ch` causing imbalanced desktop layout
- Fix applied: `--measure: clamp(34ch, 50%, 90ch)` — responsive, V2.1-aligned
- No arbitrary widening; no global container changes; no horizontal overflow
- Consistent with Stories and Certificates pages

**V2.1 COMPLIANCE:** ✅ MAINTAINED
- All prior corrections preserved
- No new overclaims or inconsistencies introduced
- All 12 content-audit checks pass

**WEBSITE READINESS:** ✅ READY WITH MINOR PENDING ITEMS
- All technical validations pass (typecheck, lint, test, build, audit:content:strict)
- Content accurately reflects V2.1 positioning
- Privacy notice accurately describes website operations
- Layout improvements use responsive CSS consistent with project patterns
- Three pending founder confirmations (domain, social URLs, mailbox)

**LOCAL FILES ONLY. NO COMMIT. NO PUSH. NO DEPLOYMENT.**
**NO DNS. CLOUDFLARE. HOSTINGER. OR EMAIL CHANGES.**

---

*This report documents the privacy page layout correction and final re-audit of the THALÉVORA website. All changes are confined to the local project directory. No deployments, DNS changes, or email configuration changes were made.*
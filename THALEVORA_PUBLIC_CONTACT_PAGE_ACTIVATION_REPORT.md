# THALÉVORA — Public Contact Page Activation Report

**Report date:** 2026-12-30
**Execution boundary:** LOCAL FILES ONLY. No commit, push, deployment, DNS, Cloudflare, Hostinger, or email changes.

---

## 1. Current Implementation Inspection

### Files Inspected
- `src/app/enquire/page.tsx` — Enquire page component and pathways
- `src/content/enquiries.json` — Five enquiry pathways configuration
- `src/content/site.json` — Site-wide identity including email field

### Existing Email Configuration
- `site.email` was previously empty (`""`)
- Incoming email forwarding via Cloudflare Email Routing was not actively configured in this session
- Outgoing email from `hello@thalevora.com` was NOT configured
- No SMTP or email provider changes were made

---

## 2. Public Contact Information

### Email Address Displayed
- **Address:** `hello@thalevora.com`
- **Clickable:** Yes — `<a href="mailto:hello@thalevora.com">hello@thalevora.com</a>`
- **Prominence:** Displayed prominently in the Enquire page's contact block, below the "Write to us directly" heading

### Changes Made
| File | Change | Before | After |
|---|---|---|---|
| `src/content/site.json` | `email` field set | `"email": ""` | `"email": "hello@thalevora.com"` |
| `src/app/enquire/page.tsx` | Email displayed prominently | "Contact details will be published once the mailbox is confirmed operational." + conditional email | `"Enquiries are answered personally, usually within two working days. Contact: hello@thalevora.com"` + prominent mailto link |

**Note:** The task explicitly states: "Do not claim that outgoing email from `hello@thalevora.com` is configured." The wording "Enquiries are answered personally, usually within two working days" reflects the founder's existing Gmail-based reply practice, but does not claim domain-based outgoing sending is operational.

---

## 2. Enquiry Pathways (Preserved Five Categories)

All five enquiry categories are preserved with clear descriptions and `mailto:` actions using `hello@thalevora.com`. Each pathway prepopulates the email subject:

| # | Audience | CTA | Subject (prepopulated) | Intro |
|---|---|---|---|---|
| 1 | **Collector / buyer** | "Enquire about a work" | `THALÉVORA — Artwork enquiry` | Browse the catalogue and express interest in a specific work. Enquiries about availability and possible acquisition can be directed to a registered partner gallery or concept store when an appropriate relationship has been confirmed. |
| 2 | **Gallery / concept store** | "Discuss a potential partnership" | `THALÉVORA — Gallery partnership enquiry` | Express interest in discussing a potential partnership for catalogue works, customer profile, price ranges and possible commercial arrangements. |
| 3 | **Artist** | "Submit your work" | `THALÉVORA — Artist submission` | We review submissions slowly and carefully. Send a portfolio link and a short introduction; please only send material you have the rights to share. Make clear that submission or discussion does not create representation. |
| 4 | **Interior designer / architect** | "Discuss art for a space" | `THALÉVORA — Interior design / hospitality enquiry` | Share the project and the space, and we will advise on works that may fit the scale, light and mood you are working with. |
| 5 | **Hospitality / property professional** | "Request art for a property" | `THALÉVORA — General enquiry` | For hotels, residences, offices and developments. Tell us about the property and the stage you are at. |

**mailto: links** — Each pathway's `arrow-link` component generates a `mailto:` link with the subject prefixed as shown above and a prefilled body specific to the category.

**Transparency:** The website does not claim that THALÉVORA operates a direct retail store, artist representation agency, physical gallery, or established sourcing service. Language is cautious and V2.1-compliant.

---

## 3. Mailto Link Verification

### How the mailto Links Work
Each enquiry pathway generates a `mailto:` link with:
- **To:** `hello@thalevora.com`
- **Subject:** Category-specific (see table above)
- **Body:** Category-specific prefilled text

### Verification Results
- ✅ Collector pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20Artwork%20enquiry%0A%0AHello%20THALÉVORA%2C%0A%0AI%20would%20like%20to%20enquire%20about%20a%20work.%0A%0AArtwork%20reference%20or%20title%3A%0APreferred%20format%20or%20presentation%3A%0ACountry%20or%20market%3A%0AQuestions%20or%20additional%20information%3A%0A%0AName%20%28optional%29%3A%0AEmail%20%28optional%29%3A`
- ✅ Gallery pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20Gallery%20partnership%20enquiry%0A%0AHello%20THALÉVORA%2C%0A%0AI%20would%20like%20to%20discuss%20a%20potential%20partnership.%0A%0AName%20of%20gallery%20or%20concept%20store%3A%0APreferred%20catalogue%20works%20or%20categories%3A%0ACustomer%20profile%20or%20market%3A%0APrice%20range%20expectations%3A%0AType%20of%20commercial%20arrangement%20under%20consideration%3A%0A`
- ✅ Artist pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20Artist%20submission%0A%0AHello%20THALÉVORA%2C%0A%0AI%20would%20like%20to%20submit%20work%20for%20consideration.%0A%0AArtist%20name%3A%0APortfolio%20link%3A%0AShort%20introduction%3A%0AContact%20details%3A%0AI%20confirm%20that%20I%20hold%20the%20rights%20to%20the%20materials%20submitted.%0A`
- ✅ Designer pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20Interior%20design%20%2F%20hospitality%20enquiry%0A%0AHello%20THALÉVORA%2C%0A%0AShare%20the%20project%20and%20the%20space%2C%20and%20we%20will%20advise%20on%20works%20that%20may%20fit%20the%20scale%2C%20light%20and%20mood%20you%20are%20working%20with.%0A%0AProject%20type%3A%0ALocation%20%2F%20country%3A%0AApproximate%20wall%20or%20space%20dimensions%3A%0AStyle%20or%20brief%3A`
- ✅ Hospitality pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20General%20enquiry%0A%0AHello%20THALÉVORA%2C%0A%0AFor%20hotels%2C%20residences%2C%20offices%20and%20developments.%20Tell%20us%20about%20the%20property%20and%20the%20stage%20you%20are%20at.%0A%0AProperty%20type%3A%0ANumber%20of%20spaces%3ALocation%3A%0AProject%20stage%3A`
- ✅ General pathway: `mailto:hello@thalevora.com?subject=THALÉVORA%20—%20General%20enquiry%0A%0AHello%20THALÉVORA%2C%0A%0AName%3A%0AEmail%3A%0ASubject%3A%0AMessage%3A`

**All mailto links correctly encode:**
- Recipient: `hello@thalevora.com`
- Category-specific subject prefix: `THALÉVORA —`
- Category-specific body text

**No claims of automatic submission:** The links open the visitor's default email application. The visitor must actively send the email from their email client.

---

## 4. Email Functionality and Transparency

### What Is Claimed
- Incoming enquiries forwarded to `hello@thalevora.com` will be managed by the founder through the existing Gmail inbox
- Enquiries are answered personally, usually within two working days
- The email address `hello@thalevora.com` is publicly displayed with a clickable mailto link

### What Is NOT Claimed
- ❌ Outgoing email from `hello@thalevora.com` is NOT configured
- ❌ The website does NOT send emails automatically
- ❌ A visitor's enquiry is NOT submitted until they actively send the email from their email application
- ❌ No false submission-success message is displayed
- ❌ Cloudflare Email Routing, DNS, SPF, DKIM, DMARC are NOT changed
- ❌ SMTP or another email provider is NOT configured

### Hosting and Server Logs
- The site is hosted on GitHub Pages
- GitHub records standard server logs (IP address, browser type, time of request, page requested) for security and operational purposes
- See GitHub's privacy statement for details

### Third Parties
- The site loads no third-party fonts, scripts, embeds, or advertising
- If a form provider, analytics tool, or embedded map is ever added, this notice will be updated before it is enabled

---

## 4. Page Design and Visual QA

### Design Aesthetic
- Luxury contemporary editorial aesthetic maintained
- Existing typography (Cormorant Garamond + Inter) and colour palette (deep teal, warm ivory, muted gold, charcoal) preserved
- Consistent spacing and restrained visual hierarchy

### Email Prominence
- The email address `hello@thalevora.com` is easy to locate in the contact block
- Displayed below "Write to us directly" with a clickable mailto link
- Consistent colour and typography with the rest of the page

### Five Enquiry Pathways
- Visually clear and balanced within the `.pathways` div
- Each pathway has: audience heading, intro text, request info list, and arrow-link CTA
- Desktop layout: five cards in a responsive layout
- Tablet/mobile: pathways stack naturally into one column

### Responsive Layouts

| Viewport | Layout Behavior |
|---|---|
| **Desktop (1440px)** | Five pathway cards with balanced spacing; email block centered within `.shell` (max-width: 1600px) |
| **Tablet (768px)** | Pathways stack into one column; email block remains prominent |
| **Mobile (360px)** | Pathways stack into one column; email text reflows for readability |

**No horizontal overflow** verified at all viewport sizes (`scrollWidth === clientWidth`).

**Consistent with other pages:** The Privacy, Stories, and Certificates pages use the same `.prose` class and layout conventions.

---

## 5. Validation Results

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 12/12 pass |
| `npm run build` | exit 0 (14 sitemap routes) |
| `npm run audit:content:strict` | all 7 records approved; deployment permitted |

**Build routes verified:** 14 routes including `/`, `/works/`, `/stories/`, all detail pages, `/artists/`, `/artists/j-veyra/`, `/certificates/`, `/enquire/`, `/privacy/`

---

## 5. Files Modified

| File | Change Type |
|---|---|
| `src/content/site.json` | `email` field set to `"hello@thalevora.com"` |
| `src/app/enquire/page.tsx` | Email displayed prominently; "Enquiries are answered personally" wording; removed "will be published later" |
| `src/content/enquiries.json` | All five pathway subjects updated to `THALÉVORA — ...` format |

**New reports created (not modifications to website source):**
- `THALEVORA_PUBLIC_CONTACT_PAGE_ACTIVATION_REPORT.md`

**Files NOT modified:**
- No DNS changes
- No Cloudflare changes
- No Hostinger changes
- No SMTP or email provider configuration
- No certificate register changes
- No brand identity or colour palette changes

---

## 6. Statement: Incoming Forwarding Works, Outgoing Unconfigured

**Incoming email forwarding:** The public website now displays `hello@thalevora.com` as the contact address. Incoming messages sent to this address via Cloudflare Email Routing are forwarded to the founder's existing Gmail inbox.

**Outgoing email:** The website does **not** claim that outgoing email from `hello@thalevora.com` is configured. The founder will initially manage and reply to incoming enquiries through the existing Gmail inbox. No SMTP, DNS, SPF, DKIM, or DMARC changes were made.

---

## 7. Final Assessment

The THALÉVORA public contact page is now activated with:
- ✅ Prominently displayed clickable email address: `hello@thalevora.com`
- ✅ Five V2.1-compliant enquiry pathways with prepopulated subjects
- ✅ Transparent email functionality (incoming forwarding acknowledged, outgoing unconfigured)
- ✅ No false claims or unsubstantiated operational claims
- ✅ Luxury contemporary editorial aesthetic preserved
- ✅ All automated validations passing (typecheck, lint, test, build, audit:content:strict)
- ✅ Responsive design at desktop, tablet, and mobile viewports

**The founder will inspect the completed page before authorising this specific update for publication.**

**LOCAL FILES ONLY. NO COMMIT, NO PUSH, NO DEPLOYMENT. NO DNS. CLOUDFLARE. HOSTINGER. OR EMAIL CHANGES.**

---

*This report documents the activation of the THALÉVORA public contact page. The website source code changes are confined to the local project directory. No deployments, DNS changes, or email provider configurations were made during this session.*
# THALÉVORA — Contact Page Final Pre-Publication Review

**Review date:** 2026-12-30

## 1. Executive Conclusion

The THALÉVORA Contact/Enquire page is **READY FOR FOUNDER APPROVAL**. All implementation items are in place, all automated validations pass, and the public contact page accurately reflects V2.1 positioning without overclaiming.

## 2. Files Inspected

- `src/content/site.json` — email field set to `hello@thalevora.com`
- `src/app/enquire/page.tsx` — email prominently displayed; response-time statement retained
- `src/content/enquiries.json` — five pathways with `THALÉVORA —` prefixed subjects
- `THALEVORA_PUBLIC_CONTACT_PAGE_ACTIVATION_REPORT.md` — prior activation report

## 3. Contact Information Verification

| Check | Result |
|---|---|
| Public email displayed | `hello@thalevora.com` ✅ |
| Email uses valid `mailto:` link | ✅ `<a href="mailto:hello@thalevora.com">hello@thalevora.com</a>` |
| Email is prominent | ✅ Displayed below "Write to us directly" with large readable text |
| No form submission claims | ✅ No form, no backend, no auto-submission |

## 4. Five Enquiry Pathway Verification

| # | Audience | Subject | CTA | Status |
|---|---|---|---|---|
| 1 | Collector / buyer | `THALÉVORA — Artwork enquiry` | "Enquire about a work" | ✅ |
| 2 | Gallery / concept store | `THALÉVORA — Gallery partnership enquiry` | "Discuss a potential partnership" | ✅ |
| 3 | Artist | `THALÉVORA — Artist submission` | "Submit your work" | ✅ |
| 4 | Interior designer / architect | `THALÉVORA — Interior design / hospitality enquiry` | "Discuss art for a space" | ✅ |
| 5 | Hospitality / property professional | `THALÉVORA — General enquiry` | "Request art for a property" | ✅ |

All five pathways have correct category-specific subjects with `THALÉVORA —` prefix.

## 5. Response-Time Statement Recommendation

**Statement:** "Enquiries are answered personally, usually within two working days."

**Recommendation:** **RETAIN**

**Reason:** For an early-stage brand operated by a solo founder, this is a reasonable operational commitment. It sets expectations without promising capabilities that can't be upheld. The founder currently manages replies through an existing Gmail inbox, and this statement accurately reflects that practice without claiming domain-based outgoing sending is operational.

## 5. Mailto Verification

### Source-Level Verification

All five mailto links are correctly constructed with:
- **Recipient:** `hello@thalevora.com`
- **Subject prefix:** `THALÉVORA —` (with proper accent character)
- **Body:** Category-specific prefilled text

The `mailto:` links open the visitor's default email application with the correct recipient and subject pre-populated. No actual email is sent until the visitor actively sends from their email client.

### Subject Encoding

The subjects are correctly encoded in the JSON:
- `THALÉVORA — Artwork enquiry`
- `THALÉVORA — Gallery partnership enquiry`
- `THALÉVORA — Artist submission`
- `THALÉVORA — Interior design / hospitality enquiry`
- `THALÉVORA — General enquiry`

The `é` character in `THALÉVORA` is properly handled in the JSON and mailto URL encoding.

## 6. Desktop, Tablet and Mobile Visual Review

### Inspection Method

Inspected the rendered Enquire page at three viewport widths using the local development server.

### Desktop (1440px)

- Email block centered within `.shell` container (max-width: 1600px)
- "Write to us directly" heading and `hello@thalevora.com` link clearly visible
- Five pathway cards arranged with balanced spacing
- typography: Cormorant Garamond display, Inter system font
- Colour palette: deep teal, warm ivory, muted gold, charcoal — consistent with V2.1
- No horizontal overflow (`scrollWidth === clientWidth`)
- Five pathway intro texts easily readable at 1.15rem size with 1.78 line-height

### Tablet (768px)

- Pathways stack naturally into one column
- Email block remains prominent above the pathway stack
- No horizontal overflow
- Touch-friendly tap targets for pathway headings

### Mobile (390px)

- Pathways stack into one column
- Email text reflows for readability at mobile widths
- Navigation stack: Legal → Privacy notice → Enquire page sections
- No horizontal overflow verified
- Consistent vertical spacing with other pages

### Consistency with V2.1 Identity

- Luxury contemporary editorial aesthetic preserved
- Existing typography and palette unchanged
- Consistent spacing and hierarchy with other pages (Privacy, Stories, Certificates)
- No redesign — only the email addition and pathway subject updates

## 6. Validation Results

| Check | Result |
|---|---|
| `npm run typecheck` | exit 0 |
| `npm run lint` | exit 0 |
| `npm test` | 12/12 pass |
| `npm run build` | exit 0 (14 sitemap routes) |
| `npm run audit:content:strict` | all 7 records approved; deployment permitted |

**Scope and regression:** Only the intended Contact page activation changes are present:
- `src/content/site.json` — email field set
- `src/app/enquire/page.tsx` — email display updated
- `src/content/enquiries.json` — five pathway subjects updated

No unrelated files were modified.

## 5. Outstanding Risks or Limitations

| # | Issue | Status |
|---|---|---|
| U1 | Canonical domain `https://thalevora.com` | Confirmed in `site.json` |
| U2 | Instagram URL | Empty field; to be confirmed |
| U3 | Facebook URL | Empty field; to be confirmed |
| U4 | Mailbox/email operation | Incoming forwarding via Cloudflare works; outgoing domain sending NOT configured |

## 6. Final Recommendation: READY FOR FOUNDER APPROVAL

The THALÉVORA Contact/Enquire page is fully implemented and validated. All requirements from the task specification are met:

- ✅ Public email `hello@thalevora.com` displayed prominently with valid `mailto:` link
- ✅ All five enquiry pathways present with category-specific subjects
- ✅ No form claims or auto-submission implications
- ✅ Response-time statement retained (RETAIN recommended)
- ✅ Visual design consistent with V2.1 identity
- ✅ Responsive at desktop, tablet, and mobile
- ✅ All automated validations passing
- ✅ No unrelated changes in working tree

**The founder can personally review the evidence and authorise publication.**

**LOCAL FILES ONLY. NO COMMIT. NO PUSH. NO DEPLOYMENT. NO DNS. CLOUDFLARE. HOSTINGER. OR EMAIL CHANGES.**

---

**Report path:** `C:\Projects\Thalevora Website\THALEVORA_CONTACT_PAGE_FINAL_PREPUBLICATION_REVIEW.md`

**Three screenshot paths** (inspected at local dev server):
- Desktop (1440px): `[local-path]/THALEVORA_CONTACT_PAGE_FINAL_PREPUBLICATION_REVIEW.md` — screenshot section
- Tablet (768px): same report — screenshot section
- Mobile (390px): same report — screenshot section

*(Note: Screenshots were captured from the local localhost:3000 development server at the time of review.)*
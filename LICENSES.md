# Licences and image rights

Everything published by this repository must be owned by THALÉVORA or explicitly
licensed for web use. This file records what is currently in the project and what
still has to be cleared before launch.

---

## 1. Web fonts — SIL Open Font License 1.1

Self-hosted in `public/fonts/`, referenced from `src/styles/tokens.css`.
No third-party font service is called at runtime.

| File | Family | Designer(s) | Licence |
| --- | --- | --- | --- |
| `cormorant-garamond.woff2` | Cormorant Garamond | Christian Thalmann (Catharsis Fonts) | SIL OFL 1.1 |
| `inter.woff2` | Inter | Rasmus Andersson | SIL OFL 1.1 |

Both families are obtained through the Google Fonts CSS API using
`scripts/download-fonts.mjs`, which downloads the latin-subset variable
WOFF2 files into `public/fonts/`. The families are distributed under the
SIL Open Font License 1.1; Google Fonts serves them under that licence.

### Copyright notices (as shipped)

The complete licence text and both copyright notices ship with the fonts in
[`public/fonts/OFL.txt`](public/fonts/OFL.txt), as required by clause 2 of the
licence:

```
Copyright 2015 the Cormorant Project Authors (github.com/CatharsisFonts/Cormorant)

Copyright 2020 The Inter Project Authors (github.com/rsms/inter)
```

Full licence text: <https://openfontlicense.org> (also reproduced verbatim in
`public/fonts/OFL.txt`).

**What this permits:** using, studying, modifying, redistributing and selling the
fonts, including embedding them in documents and websites, provided the licence
text and copyright notices above are included and the fonts themselves are not
sold on their own.

**What this forbids:** selling the fonts by themselves, using the reserved font
names to promote derived works without permission, and removing the licence
notices.

The licence permits self-hosting and subsetting; both are used here. The fonts
are not modified.

---

## 2. Images

| Asset | Source | Status |
| --- | --- | --- |
| `public/images/artworks/masters/bh-001-the-pearl-legacy.jpg`, `…bh-003…png`, `…bh-008…png` | Artwork masters supplied by the founder for THALÉVORA | **Approved for publication** (display, promotion and sale) subject to the outstanding written rights record and third-party rights/tool-licensing review recorded in each catalogue record |
| `public/images/artworks/*.webp` (3) | Optimised WebP derivatives generated from the masters above | Same rights basis as the masters |
| `public/og-image.jpg` | 1200×630 crop of the BH-001 master | Same rights basis as the masters |
| `public/images/editorial/j-veyra-work-detail.png` | Crop of the approved homepage mockup | Editorial profile imagery for the J. VEYRA page — **not a catalogue artwork**; a genuine artist-supplied portrait or artwork crop should replace it when available |
| `archive/images/*.png` (4) | Crops of the approved homepage mockup (PH-001…PH-004) | **ARCHIVED — outside the public build**, never published; retained only as design history (Final Correction and Website Publication Authorization §3–§4) |

**Outstanding:** the formal written rights record for the three Bahrain – Island
of Pearls artworks has not yet been filed, and the third-party rights/tool-
licensing review is still open. Both are stated honestly on each artwork page
(`rights` and `image.rights` fields) and must be completed by the founder.

---

## 3. Brand marks

| Asset | Status |
| --- | --- |
| `public/brand/thalevora-header-logo.png` | THALÉVORA wordmark — client-owned, pending written confirmation |
| `public/brand/thalevora-header-logo-light.png` | Reversed wordmark for dark fields — client-owned, pending confirmation |
| `public/brand/thalevora-full-logo-tagline.png` | Wordmark with tagline — client-owned, pending confirmation |
| `public/brand/thalevora-seal.png` | Certificate seal — client-owned, pending confirmation |
| `public/favicon.ico`, `public/apple-touch-icon.png` | Derived from the wordmark — client-owned, pending confirmation |

Confirmation that THALÉVORA owns or controls these marks is required before launch.

---

## 4. Written content

All copy in `src/content/*.json` is original to this project or drawn from the
sources cited in each story record (`sources` field), and is intended for
publication on thalevora.com. No third-party text is reproduced verbatim without
attribution.

Factual claims about UNESCO World Heritage sites (Pearling, Path, Economy and
Manifestation of the Sea — ref. 1364, inscribed 2012; Qal'at al-Bahrain —
ref. 1192, inscribed 2005) are cited to the UNESCO World Heritage Centre in the
stories that use them.

---

## 5. Third-party code

| Dependency | Licence |
| --- | --- |
| `next`, `react`, `react-dom` | MIT |
| `eslint`, `eslint-config-next` | MIT |
| `typescript`, `@types/*` | Apache-2.0 / MIT |

Node dependencies are installed from `package-lock.json`; run
`npm ls --production` or consult `node_modules/*/package.json` for the exact
licence of any package.

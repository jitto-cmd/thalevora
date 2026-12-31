# THALÉVORA — Certificate Register Architecture Audit

- **Date:** 2026-12-29
- **Scope:** Read-only investigation of the existing certificate verification register implementation. No files were edited, no records added, no functionality changed, no commits/pushes/deployments performed.
- **Repo:** `jitto-cmd/thalevora` (branch `main`)
- **Deliverable of this task:** this report.

---

## 1) The page and component responsible for certificate lookup

### 1.1 Page: `src/app/certificates/page.tsx` (route `/certificates/`)

File: `src/app/certificates/page.tsx`

- Imports and renders the lookup component:
  ```tsx
  import { CertificateLookup } from "@/components/CertificateLookup";
  ```
- Also imports `certificateRegistry` from `@/lib/content` and displays the register summary:
  ```tsx
  <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
    Register last updated {certificateRegistry.updated} · {certificateRegistry.records.length}{" "}
    published record{certificateRegistry.records.length === 1 ? "" : "s"}.
  </p>
  ```
- Contains the explanatory prose: "What a certificate records" (lists the public verification fields: certificate ID, artwork reference, artwork title, collection, production reference, medium, dimensions, edition status and issue date), "How to read the identifiers", "What a certificate does not prove", and "Requesting a record check".

### 1.2 Component: `src/components/CertificateLookup.tsx`

File: `src/components/CertificateLookup.tsx` (`"use client"`)

- Imports the register directly:
  ```tsx
  import registry from "@/content/certificate-registry.json";
  import type { CertificateRecord } from "@/lib/types";
  ```
  The records are re-typed as `CertificateRecord[]` (the comment explains: with `records: []` the inferred element type would be `never`, so the lookup keeps working when records are added later without touching this component).
- Renders a form with a single text input ("Certificate ID or artwork reference", placeholder `TH-COA-0001`) and a submit button ("Check this record").
- On submit it normalizes the query and searches the bundled registry:

  ```tsx
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = query.trim().toUpperCase().replace(/\s+/g, "");
    if (!key) { setResult(null); return; }
    const record = records.find(
      (entry) => entry.certificateId.toUpperCase() === key || entry.artworkId.toUpperCase() === key,
    );
    setResult(record ? { found: true, record } : { found: false });
  }
  ```

- On a match it renders the record's fields (Certificate ID, Artwork reference, Artwork title, Collection, Production reference, Medium, Dimensions, Edition status, Issue date), filtering out `null` values.
- On no match it shows: "No matching entry was found in the published reference register. Please contact THALÉVORA with the certificate ID and the artwork reference so it can be checked against the records we hold."
- It also carries the disclaimer: "This lookup confirms that a matching record exists in THALÉVORA's published reference register. It is not a cryptographic authentication system and it does not independently prove copyright ownership. The register is updated only when a certificate has actually been issued."

---

## 2) The data source used by the lookup system

- The lookup uses the JSON file `src/content/certificate-registry.json`, imported as a module (`import registry from "@/content/certificate-registry.json"`).
- The same file is also loaded in `src/lib/content.ts`:
  ```ts
  import registryJson from "@/content/certificate-registry.json";
  export const certificateRegistry: { version: number; updated: string; records: CertificateRecord[] } =
    registryJson as unknown as { version: number; updated: string; records: CertificateRecord[] };
  ```
- A second, separate source exists for **unpublished/pending** certificate records: `founder-review/certificate-registry-pending.json`. It is outside `src/`, is never bundled into the site, and is not used by the lookup.
- The audit script (`scripts/content-audit.mjs`) reads `src/content/certificate-registry.json` as well; `tests/content.test.mjs` reads it too.

---

## 3) Where published certificate records are stored

- **Published register (bundled into the site):** `src/content/certificate-registry.json`
  - Current content (empty register, as of the audit):
    ```json
    {
      "$comment": "PUBLIC VERIFICATION REGISTER ONLY. This file is bundled into the public site. It must never contain purchaser names, email addresses, addresses, payment details, private notes, drafts or unsold certificates. Add a record only when the certificate has actually been issued. TH-COA-0001 is held in founder-review/certificate-registry-pending.json pending founder confirmation of issuance.",
      "version": 1,
      "updated": "2026-12-29",
      "records": []
    }
    ```
- **Pending/unpublished register (never published):** `founder-review/certificate-registry-pending.json`
  - Holds TH-COA-0001 with extra fields not allowed in the public register, e.g. `productionDate`, `issuanceConfirmed: false`, `evidence` (file, productionNote, signatoryBlock, extractedOn) and `note`. Its `$comment` says: "FOUNDER REVIEW ONLY — NOT PUBLISHED… Do not move a record into src/content/certificate-registry.json until issuance is confirmed in writing."

---

## 4) Data structure and required fields for each certificate record

### 4.1 Top-level structure (both registry files)

```json
{
  "$comment": "...",
  "version": 1,
  "updated": "2026-12-29",
  "records": [ ... ]
}
```

- `version`: number (currently `1`)
- `updated`: string, ISO date (currently `"2026-12-29"`)
- `records`: array of certificate record objects

### 4.2 Record shape

Defined by the TypeScript interface in `src/lib/types.ts`:

```ts
export interface CertificateRecord {
  certificateId: string;
  artworkId: string;
  artworkTitle: string;
  collection: string | null;
  productionRef: string | null;
  medium: string | null;
  dimensions: string | null;
  editionStatus: string | null;
  issueDate: string | null;
}
```

- **Required (non-null):** `certificateId`, `artworkId`, `artworkTitle` (enforced as truthy/required in both the audit script and the tests).
- **Optional/nullable:** `collection`, `productionRef`, `medium`, `dimensions`, `editionStatus`, `issueDate`.
- Only these nine keys are allowed in the public register.

### 4.3 Validation rules (enforced by `scripts/content-audit.mjs` and `tests/content.test.mjs`)

Audit script (`scripts/content-audit.mjs`):

- `ALLOWED_KEYS = {"certificateId","artworkId","artworkTitle","collection","productionRef","medium","dimensions","editionStatus","issueDate"}` — any other key is a problem ("exposes an unexpected field").
- `FORBIDDEN_KEY_PATTERN = /(name|email|address|phone|payment|buyer|customer|note|ip)/i` (with an `artworkTitle` exemption in the audit) — a key matching this pattern is flagged as "may contain private data".
- Required: `record.certificateId`, `record.artworkId`, `record.artworkTitle` must be present.
- Tests additionally assert: no duplicate `certificateId` values; no string value containing `@` (i.e., no email in any field).

---

## 5) How the website determines whether a certificate ID or artwork reference matches

From `src/components/CertificateLookup.tsx`:

1. The submitted query is normalized: `query.trim().toUpperCase().replace(/\s+/g, "")` (trim, uppercase, remove all whitespace).
2. A record matches if, for any record in the bundled registry:
   - `entry.certificateId.toUpperCase() === key`, or
   - `entry.artworkId.toUpperCase() === key`.
3. Matching is therefore case-insensitive and whitespace-insensitive, on either the certificate ID (e.g., `TH-COA-0001`) or the artwork reference (e.g., `BH-003`).

---

## 6) How the published record count and last-updated date are calculated

- **Last-updated date:** taken directly from the register's top-level `updated` field (`certificateRegistry.updated`, displayed as `Register last updated {updated}` on the certificates page).
- **Published record count:** `certificateRegistry.records.length` (displayed as `· {n} published record(s)`).
- Both come from `src/content/certificate-registry.json`; there is no separate computation.

---

## 7) Whether the register is JSON-based, database-backed, or another implementation

- **JSON-based.** The register is a static JSON file (`src/content/certificate-registry.json`) that is bundled into the public site (imported as a module). There is no database, no API, no server-side lookup. The lookup runs entirely in the browser against the bundled JSON.

---

## 8) Whether adding a new record requires a code change and GitHub deployment

- **No code change is required** to add a record: you edit `src/content/certificate-registry.json` (append an object to `records`, using only the allowed fields, and update `version`/`updated` as appropriate).
- Adding a record does require a **commit and push**, which triggers the GitHub Actions build/deploy workflow (the site is a static export; the registry JSON is part of the build inputs).
- The change is gated by the content audit/tests: `npm run audit:content:strict` must pass (the strict audit exits non-zero if any problem is found, blocking the production deploy job). Registry-specific rules: only allowed keys, required fields present, unique certificate IDs, no email/private data in any value.
- Example of a pending record that is *not* yet publishable: `founder-review/certificate-registry-pending.json` (TH-COA-0001, `issuanceConfirmed: false`).

---

## 9) Whether there is already an administrative workflow for publishing certificates

- **No administrative workflow exists** (no admin UI, no script, no API, no server-side publishing path).
- Publication is a manual, repo-level action: edit `src/content/certificate-registry.json` in the repository (founder action), subject to the validation rules above.
- The only existing "publishing" mechanism for the pending TH-COA-0001 is manual movement of the record from `founder-review/certificate-registry-pending.json` into `src/content/certificate-registry.json`, and only after issuance is confirmed in writing (per the `$comment` in that file).

---

## 10) Recommended operating procedure for THALÉVORA

Based on the current design, recommended operating procedure:

1. **Maintain a private internal Certificate Master Register** (e.g., keep and extend `founder-review/certificate-registry-pending.json` or a similarly private location outside `src/`). This register may contain the full internal data (including `issuanceConfirmed`, `evidence`, `note`, `productionDate`, etc.) and is never bundled into the site.
2. **Publish only formally issued and approved certificates.** A record may be moved into `src/content/certificate-registry.json` only after written confirmation that the certificate was actually issued (e.g., the existing TH-COA-0001 pattern: `issuanceConfirmed: false` → confirm in writing → then add to the public register).
3. **Publish only the public verification fields** in `src/content/certificate-registry.json`: `certificateId`, `artworkId`, `artworkTitle`, `collection`, `productionRef`, `medium`, `dimensions`, `editionStatus`, `issueDate`. Never include purchaser names, email addresses, addresses, payment details, private notes, drafts, or unsold certificates (the `$comment` of the public register and the audit rules enforce this).
4. **Ensure the public checker searches the published records only.** The lookup (`CertificateLookup`) imports only `src/content/certificate-registry.json`; keep the pending register outside `src/` so it is never bundled.
5. **Preserve the existing certificate verification limitations and disclosures.** Keep the "What a certificate does not prove" section on the `/certificates/` page, the lookup disclaimer ("It is not a cryptographic authentication system and it does not independently prove copyright ownership"), the statement that "The register is updated only when a certificate has actually been issued", and the required-field/uniqueness/private-data validation in the audit and tests.

## 11) Current state summary

- Public register: `src/content/certificate-registry.json` with `records: []` (0 published records), `version: 1`, `updated: "2026-12-29"`.
- Pending (unpublished) register: `founder-review/certificate-registry-pending.json` with one record (TH-COA-0001) awaiting founder confirmation of issuance.
- Lookup: `/certificates/` page → `CertificateLookup` client component, searching by certificate ID or artwork reference against the bundled public registry.

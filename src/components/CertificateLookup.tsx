"use client";

import { useState, type FormEvent } from "react";
import registry from "@/content/certificate-registry.json";
import type { CertificateRecord } from "@/lib/types";
import { site } from "@/lib/site";

/*
 * The published register is typed from the shared CertificateRecord shape
 * rather than inferred from the JSON: with `records: []` the inferred element
 * type would be `never`, and the lookup must keep working when records are
 * added later without touching this component.
 */
const records: CertificateRecord[] = registry.records as unknown as CertificateRecord[];

interface Result {
  found: boolean;
  record?: CertificateRecord;
}

/**
 * Static reference lookup (Master Plan §7, version 1 recommended approach).
 * Runs entirely in the browser against the public register bundled with the
 * site. It reports whether a matching record exists in THALÉVORA's published
 * register — it is not a cryptographic authentication system.
 */
export function CertificateLookup() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const key = query.trim().toUpperCase().replace(/\s+/g, "");
    if (!key) {
      setResult(null);
      return;
    }
    const record = records.find(
      (entry) =>
        entry.certificateId.toUpperCase() === key || entry.artworkId.toUpperCase() === key,
    );
    setResult(record ? { found: true, record } : { found: false });
  }

  const fields: Array<[string, string | null]> = result?.record
    ? [
        ["Certificate ID", result.record.certificateId],
        ["Artwork reference", result.record.artworkId],
        ["Artwork title", result.record.artworkTitle],
        ["Collection", result.record.collection],
        ["Production reference", result.record.productionRef],
        ["Medium", result.record.medium],
        ["Dimensions", result.record.dimensions],
        ["Edition status", result.record.editionStatus],
        ["Issue date", result.record.issueDate],
      ].filter(([, value]) => value !== null) as Array<[string, string | null]>
    : [];

  return (
    <section className="lookup" aria-labelledby="lookup-title">
      <h2 className="lookup__title" id="lookup-title">
        Check a certificate record
      </h2>
      <p className="lookup__hint">
        Enter the certificate ID printed on your certificate — for example TH-COA-0001 — or the
        artwork reference, such as BH-003.
      </p>

      <form className="lookup__form" onSubmit={handleSubmit} noValidate={false}>
        <div className="lookup__field">
          <label className="lookup__label" htmlFor="certificate-id">
            Certificate ID or artwork reference
          </label>
          <input
            className="lookup__input"
            id="certificate-id"
            name="certificate-id"
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="TH-COA-0001"
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <button className="lookup__button" type="submit">
          Check this record
        </button>
      </form>

      <div className="lookup__result" role="status" aria-live="polite">
        {result?.found && result.record ? (
          <>
            <p className="lookup__status lookup__status--found">
              A matching THALÉVORA certificate record was found.
            </p>
            <dl className="lookup__record">
              {fields.map(([label, value]) => (
                <div className="facts__row" key={label}>
                  <dt className="facts__key">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : result && !result.found ? (
          <p className="lookup__status">
            No matching entry was found in the published reference register. Please contact
            THALÉVORA with the certificate ID and the artwork reference so it can be checked
            against the records we hold.
            {site.email ? (
              <>{" "}<a href={`mailto:${site.email}?subject=${encodeURIComponent("Certificate record check")}`}>Request a record check</a>.</>
            ) : (
              <> Direct contact details will be published once the mailbox is operational.</>
            )}
          </p>
        ) : null}
      </div>

      <p className="lookup__disclaimer">
        This lookup confirms that a matching record exists in THALÉVORA&rsquo;s published
        reference register. It is not a cryptographic authentication system and it does not
        independently prove copyright ownership. The register is updated only when a
        certificate has actually been issued.
      </p>
    </section>
  );
}

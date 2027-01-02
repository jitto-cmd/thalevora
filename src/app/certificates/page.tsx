import { CertificateLookup } from "@/components/CertificateLookup";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { certificateRegistry } from "@/lib/content";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { mailto } from "@/lib/mail";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const description =
  "What a THALÉVORA certificate records, how to read the identifiers, what it does not prove, and how to request a record check.";

export const metadata = pageMeta({
  title: "Certificates",
  description,
  path: "/certificates/",
});

export default function CertificatesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Certificates", description, path: "/certificates/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Certificates", path: "/certificates/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Authenticity records"
        title="How certificates work"
        standfirst="A certificate is a record of what was issued and by whom. It is deliberately modest about what it proves — this page sets out exactly what is recorded, and what is not."
        className="page-head--editorial"
      />

      <div className="shell page-section certificate-layout">
        <div>
          <div className="prose">
            <h2>What a certificate records</h2>
            <p>
              Every certificate THALÉVORA issues carries a unique reference tied to one physical
              print and its production record. The published register holds only the public
              verification fields: certificate ID, artwork reference, artwork title, collection,
              production reference, medium, dimensions, edition status and issue date.
            </p>
            <p>
              The register never contains purchaser names, email addresses, addresses, payment
              details or private notes. Draft and unsold certificates are not listed as issued.
            </p>

            <h2>How to read the identifiers</h2>
            <ul>
              <li>
                <strong>Certificate ID</strong> — printed on the certificate in the form
                TH-COA-0001: a THALÉVORA prefix, the document type, and a serial number.
              </li>
              <li>
                <strong>Artwork reference</strong> — the permanent internal ID of the work, for
                example BH-003. It does not change if the work is later renamed.
              </li>
              <li>
                <strong>Artwork title</strong> — the same title published on that work&rsquo;s
                own page.
              </li>
              <li>
                <strong>Recorded details</strong> — medium, dimensions, edition status and issue
                date appear only where they were actually recorded.
              </li>
            </ul>

            <h2>What a certificate does not prove</h2>
            <ul>
              <li>It does not transfer or prove exclusive copyright ownership.</li>
              <li>It does not prove investment value, or any future value.</li>
              <li>
                It does not prove that a work was painted by hand; a work&rsquo;s production
                method is stated on its own page where it has been recorded.
              </li>
              <li>
                It does not confirm an edition limit, unless that limit was separately committed
                and documented.
              </li>
            </ul>

            <h2>Requesting a record check</h2>
            <p>
              THALÉVORA maintains a reference record for certificates it issues. To request a
              record check, provide the certificate ID and artwork reference. A successful match
              confirms that the details correspond to a record held by THALÉVORA.
            </p>
            <p>
              {site.email ? (
                <>If you prefer to write to us directly, email <a href={`mailto:${site.email}`}>{site.email}</a> with both references and we will check them against the records we hold.</>
              ) : (
                <>A direct contact address for record checks will be published here once the mailbox is confirmed operational.</>
              )}
            </p>
          </div>
        </div>

        <div className="certificate-layout__aside">
          <img
            className="certificate-layout__seal"
            src="/brand/thalevora-seal.png"
            width={1200}
            height={1220}
            alt="THALÉVORA certificate seal"
            loading="lazy"
            decoding="async"
          />

          <CertificateLookup />

          <div className="prose" style={{ marginTop: "clamp(2rem, 4vw, 3rem)" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
              Register last updated {certificateRegistry.updated} · {certificateRegistry.records.length}{" "}
              published record{certificateRegistry.records.length === 1 ? "" : "s"}.
            </p>
            {mailto("Certificate record check", "Hello THALÉVORA,\n\nCertificate ID:\nArtwork reference:\n\n") ? (
              <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                Need to verify by email?{" "}
                <a href={mailto("Certificate record check", "Hello THALÉVORA,\n\nCertificate ID:\nArtwork reference:\n\n") as string}>
                  Request a record check
                </a>
                .
              </p>
            ) : (
              <p style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                Direct record-check contact details will be published once the mailbox is operational.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

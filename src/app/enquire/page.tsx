import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import enquiries from "@/content/enquiries.json";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { mailto } from "@/lib/mail";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const description =
  "Contact THALÉVORA about acquiring an artwork, artist submissions, or discussing a potential partnership. No direct sales, checkout or payment is available on this site.";

export const metadata = pageMeta({
  title: "Enquire",
  description,
  path: "/enquire/",
});

export default function EnquirePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Enquire", description, path: "/enquire/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Enquire", path: "/enquire/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Contact"
        title="Talk to THALÉVORA"
        standfirst="THALÉVORA is an early-stage art brand developing a curated catalogue and editorial platform for selected works by independent artists and thoughtfully documented editions."
      />

      <div className="shell page-section">
        <div className="pathways">
          {enquiries.pathways.map((pathway) => (
            <div className="pathway" key={pathway.id}>
              <h2 className="pathway__audience">{pathway.audience}</h2>

              <div>
                <p className="pathway__intro">{pathway.intro}</p>
                <ul className="pathway__info">
                  {pathway.requestInfo.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pathway__action">
                {mailto(pathway.subject, pathway.body) ? (
                  <a className="arrow-link" href={mailto(pathway.subject, pathway.body) as string}>
                    <span>{pathway.cta}</span>
                    <span className="arrow-link__glyph" aria-hidden="true">→</span>
                  </a>
                ) : (
                  <p className="pathway__intro" style={{ margin: 0 }}>
                    Contact details will be published once the mailbox is operational.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="contact-block">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold-on-light)" }}>
              Write to us directly
            </p>
            <p style={{ marginTop: "0.85rem", color: "var(--muted)", maxWidth: "46ch" }}>
              THALÉVORA is an early-stage art brand developing a curated catalogue and editorial platform for selected works by independent artists and thoughtfully documented editions.
</p>
            <p style={{ marginTop: "1.5rem", color: "var(--muted)", textAlign: "right" }}>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
          {site.email ? (
            <a className="contact-block__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          ) : (
            <p className="contact-block__email" style={{ fontSize: "1rem" }}>
              Contact email pending.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

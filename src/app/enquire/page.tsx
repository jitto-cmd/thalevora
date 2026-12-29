import { PageHead } from "@/components/PageHead";
import enquiries from "@/content/enquiries.json";
import { mailto } from "@/lib/mail";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Enquire",
  description:
    "Contact THALÉVORA about acquiring an artwork, sourcing art for a space, artist submissions and general enquiries.",
  path: "/enquire/",
});

export default function EnquirePage() {
  return (
    <>
      <PageHead
        eyebrow="Contact"
        title="Talk to THALÉVORA"
        standfirst={
          site.email
            ? "Choose the route that fits. Each one opens a pre-addressed email — no account, no form, no waiting on a portal."
            : "Choose the route that fits. Direct contact details will be published here once the mailbox is confirmed operational."
        }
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
                    <span className="arrow-link__glyph" aria-hidden="true">
                      →
                    </span>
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
              {site.positioning}. {site.email ? "Enquiries are answered personally, usually within two working days." : "Contact details will be published here once the mailbox is confirmed operational."}
            </p>
          </div>
          {site.email ? (
            <a className="contact-block__email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          ) : (
            <p className="contact-block__email" style={{ fontSize: "1rem" }}>Contact email pending.</p>
          )}
        </div>
      </div>
    </>
  );
}

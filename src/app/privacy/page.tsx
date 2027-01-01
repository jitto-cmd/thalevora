import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

const description =
  "How THALÉVORA handles information on this website: no forms, no accounts, no cookies and no analytics in version one.";

export const metadata = pageMeta({
  title: "Privacy",
  description,
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Privacy", description, path: "/privacy/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Privacy", path: "/privacy/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Legal"
        title="Privacy notice"
        standfirst="This notice describes what the version one website actually collects. It is short because the site does very little."
        className="page-head--editorial"
      />

      <div className="shell page-section privacy-page">
        <div className="prose">
          <h2>Who is responsible</h2>
          <p>
            THALÉVORA is an early-stage art brand developing a curated catalogue and editorial platform for selected works by independent artists and thoughtfully documented editions.{" "}
            {site.email ? (
              <>Questions about this notice can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</>
            ) : (
              <>A contact address for privacy questions will be published here once the mailbox is confirmed operational.</>
            )}
          </p>

          <h2>What this website collects</h2>
          <p>
            Nothing directly. Version one has no contact forms, no accounts, no newsletter
            signup, no cookies, no analytics and no tracking scripts. Your visit is not
            profiled.
          </p>

          <h2>Email enquiries</h2>
          <p>
            Every enquiry route on this site opens a pre-addressed email in your own mail
            application. The message — including anything you choose to put in it — is delivered
            to us through your email provider and ours. We keep that correspondence so we can
            answer you and follow up, and we do not sell it or add it to mailing lists.
          </p>

          <h2>Hosting and server logs</h2>
          <p>
            This site is hosted on GitHub Pages. Like most web hosts, GitHub records standard
            server logs — typically IP address, browser type, time of request and the page
            requested — for security and operational purposes. See{" "}
            <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" rel="noopener noreferrer" target="_blank">
              GitHub&rsquo;s privacy statement
            </a>{" "}
            for how it handles that data.
          </p>

          <h2>Third parties</h2>
          <p>
            The site loads no third-party fonts, scripts, embeds or advertising. If a form
            provider, analytics tool or embedded map is ever added, this notice will be updated
            before it is enabled.
          </p>

          <h2>Links to other sites</h2>
          <p>
            Where the site links out — to UNESCO reference pages, or to social profiles once they
            are published — those sites operate under their own privacy policies.
          </p>

          <h2>Keeping records</h2>
          <p>
            Where artwork, certificates or artist permissions involve personal information, we
            keep the minimum records needed to honour those commitments, and we never publish
            purchaser details in the public certificate register.
          </p>

          <h2>Your choices</h2>
          <p>
            {site.email ? (
              <>You can ask what information we hold about you, ask for corrections, or ask us to delete correspondence, by emailing <a href={`mailto:${site.email}`}>{site.email}</a>. </>
            ) : (
              <>You can ask what information we hold about you, ask for corrections, or ask us to delete correspondence once the contact address is published. </>
            )}
            You can also browse this entire website without providing any information at all.
          </p>

          <h2>Changes to this notice</h2>
          <p>
            This notice reflects the site as it operates today. It will be revised before any new
            data collection is introduced.
          </p>

          <p className="note">Last updated 28 December 2026.</p>
        </div>
      </div>
    </>
  );
}

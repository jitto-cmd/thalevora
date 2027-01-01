import { ArtworkCard } from "@/components/ArtworkCard";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { publicArtworks } from "@/lib/content";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/meta";

const description =
  "Selected artworks from THALÉVORA, each with its artist, year, medium, production method and enquiry status.";

export const metadata = pageMeta({
  title: "Works",
  description,
  path: "/works/",
});

export default function WorksPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Works", description, path: "/works/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Works", path: "/works/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Catalogue"
        title="Works"
        standfirst="Every work is listed with the details we can confirm: artist, year, medium, production method and edition status. Where a detail is not yet verified, the page says so."
      />
      <div className="shell page-section">
        <div className="works-grid">
          {publicArtworks.map((artwork, index) => (
            <ArtworkCard key={artwork.slug} artwork={artwork} priority={index < 2} headingLevel="h2" />
          ))}
        </div>
      </div>
    </>
  );
}

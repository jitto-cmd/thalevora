import { ArtworkCard } from "@/components/ArtworkCard";
import { PageHead } from "@/components/PageHead";
import { publicArtworks } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Works",
  description:
    "Selected artworks from THALÉVORA, each with its artist, year, medium, production method and enquiry status.",
  path: "/works/",
});

export default function WorksPage() {
  return (
    <>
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

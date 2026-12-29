import Link from "next/link";
import type { Artwork } from "@/lib/types";

/** Compact caption line: artist, then medium — or year — or an honest placeholder. */
export function artworkMeta(artwork: Artwork): string {
  return [artwork.artist, artwork.medium ?? artwork.year ?? "Medium to be confirmed"]
    .filter(Boolean)
    .join(" · ");
}

interface ArtworkCardProps {
  artwork: Artwork;
  /** Hero/above-the-fold images load eagerly; everything else lazy-loads. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}

/** One work: framed image, title and caption. Artwork is the visual authority. */
export function ArtworkCard({ artwork, priority = false, headingLevel = "h3" }: ArtworkCardProps) {
  const Heading = headingLevel;

  return (
    <Link className="work" href={`/works/${artwork.slug}/`}>
      <div className="work__frame">
        <img
          src={artwork.image.src}
          width={artwork.image.width}
          height={artwork.image.height}
          alt={artwork.image.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
      <Heading className="work__title">{artwork.title}</Heading>
      <p className="work__meta">{artworkMeta(artwork)}</p>
    </Link>
  );
}

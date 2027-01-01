import Link from "next/link";
import { artistByCredit } from "@/lib/content";
import type { Artwork } from "@/lib/types";

/** Compact caption line: medium -- or year -- or an honest placeholder. */
export function artworkMeta(artwork: Artwork): string {
  return [artwork.medium ?? artwork.year ?? "Medium to be confirmed"]
    .filter(Boolean)
    .join(" · ");
}

/**
 * Artist name, linked only when an approved artist profile exists for the
 * credit. House works credited to THALÉVORA render as plain text: the link
 * target must never be guessed from the name (a slugified "THALÉVORA" once
 * produced a 404), and the brand must not be linked to J. VEYRA's profile.
 */
export function artistMeta(artwork: Artwork): React.ReactNode {
  const artist = artistByCredit(artwork.artist);
  if (!artist) return <span className="work__artist">{artwork.artist}</span>;
  return (
    <Link className="work__artist" href={`/artists/${artist.slug}/`}>
      {artwork.artist}
    </Link>
  );
}

/** One work: framed image, title and caption. Artwork is the visual authority. */
export function ArtworkCard({ artwork, priority = false, headingLevel = "h3" }: {
  artwork: Artwork;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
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
      <p className="work__meta">
        {artworkMeta(artwork)}
        <span className="work__artistContainer">
          {artistMeta(artwork)}
        </span>
      </p>
    </Link>
  );
}
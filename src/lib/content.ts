import type { Artist, Artwork, CertificateRecord, Story } from "@/lib/types";
import artworksJson from "@/content/artworks.json";
import artistsJson from "@/content/artists.json";
import storiesJson from "@/content/stories.json";
import registryJson from "@/content/certificate-registry.json";

/**
 * The single source of truth for editorial content.
 *
 * JSON files are used so that the same records can be read by the Next.js build,
 * by `npm test` and by `npm run audit:content` without a second copy of anything.
 * Shapes are asserted here and validated structurally by tests/content.test.mjs.
 */
export const artworks: Artwork[] = artworksJson.artworks as unknown as Artwork[];
export const artists: Artist[] = artistsJson.artists as unknown as Artist[];
export const stories: Story[] = storiesJson.stories as unknown as Story[];
export const certificateRegistry: {
  version: number;
  updated: string;
  records: CertificateRecord[];
} = registryJson as unknown as { version: number; updated: string; records: CertificateRecord[] };

export function getArtwork(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

export function getArtist(slug: string): Artist | undefined {
  return artists.find((a) => a.slug === slug);
}

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

export function artworksByArtist(artistName: string): Artwork[] {
  return artworks.filter((a) => a.artist === artistName);
}

export function relatedArtworks(artwork: Artwork, limit = 3): Artwork[] {
  return artworks.filter((a) => a.slug !== artwork.slug).slice(0, limit);
}

/** The work shown in the homepage hero. */
export const featuredArtwork: Artwork = artworks[0];

/** Publication date used for editorial metadata (ISO, YYYY-MM-DD). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

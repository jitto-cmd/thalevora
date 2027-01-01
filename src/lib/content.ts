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

/**
 * Match an artwork's credited artist to an approved artist record.
 * House works credited to THALÉVORA match no record, so they are never
 * linked to (or attributed to) J. VEYRA — brand and artist stay distinct
 * (Global Search Visibility Programme §4). Comparison ignores spacing and
 * case so "J. VEYRA" matches the record name "J.VEYRA".
 */
export function artistByCredit(credit: string): Artist | undefined {
  const key = credit.replace(/\s+/g, "").toLowerCase();
  return artists.find((a) => a.name.replace(/\s+/g, "").toLowerCase() === key);
}

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

/**
 * Publication rule (Final Correction and Website Publication Authorization §3):
 * only `approved` records are eligible for publication. Draft and placeholder
 * records are never publicly rendered, and there is no per-ID exception.
 */
export function isPublicArtwork(artwork: Artwork): boolean {
  return artwork.contentStatus === "approved";
}

/** Every artwork cleared for public display. All public routes must select from this. */
export const publicArtworks: Artwork[] = artworks.filter(isPublicArtwork);

export function artworksByArtist(artistName: string): Artwork[] {
  return publicArtworks.filter((a) =>
    a.artist.toLowerCase() === artistName.toLowerCase()
  );
}

export function relatedArtworks(artwork: Artwork, limit = 3): Artwork[] {
  return publicArtworks.filter((a) => a.slug !== artwork.slug).slice(0, limit);
}

/** Homepage hero (Founder Implementation Authorization §7): BH-001. */
export const homepageHero: Artwork = lookupHomepage("BH-001");

/** Homepage gallery cards (§7): BH-003 and BH-008. */
export const homepageGallery: Artwork[] = ["BH-003", "BH-008"].map(lookupHomepage);

/**
 * Resolves a homepage ID by explicit lookup — a missing record throws at
 * build time rather than silently falling back to another work (placeholders
 * can never leak into the homepage by array position).
 */
function lookupHomepage(id: string): Artwork {
  const artwork = artworks.find((a) => a.id === id);
  if (!artwork) {
    throw new Error(`Homepage artwork ${id} is missing from src/content/artworks.json`);
  }
  if (!isPublicArtwork(artwork)) {
    throw new Error(`Homepage artwork ${id} is not cleared for public display`);
  }
  return artwork;
}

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

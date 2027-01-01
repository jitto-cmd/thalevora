import type { Artist, Artwork } from "@/lib/types";
import { BRAND_DESCRIPTION } from "@/lib/meta";
import { site } from "@/lib/site";

/**
 * Schema.org builders for the Global Search Visibility Programme (Stages 3–5).
 *
 * Factual values only: every field derives from approved content records or
 * site identity values. Nothing here invents addresses, dates, exhibitions,
 * galleries, partnerships, credentials or a private legal identity.
 */

/** One breadcrumb trail step: display name plus route path (trailing slash). */
export interface Crumb {
  name: string;
  path: string;
}

const absolute = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);

/** BreadcrumbList for a page — used on every indexable page (Stage 3/4/5). */
export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  };
}

/** WebSite node: the site-level entity every page belongs to (Stage 3). */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    alternateName: site.nameAscii,
    url: site.url,
    description: BRAND_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };
}

/** WebPage node for a single indexable page (Stage 3). */
export function webPageJsonLd({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description,
    url: absolute(path),
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    about: { "@type": "Organization", name: site.name, url: site.url },
  };
}

/**
 * Person node for an approved artist record (Stage 4).
 * Uses the published artist name only — no private legal identity, and no
 * attributes are imputed beyond the approved record (role, based-in, bio).
 */
export function personJsonLd(artist: Artist) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: artist.name,
    alternateName: artist.displayName,
    description: artist.bio,
    url: absolute(`/artists/${artist.slug}/`),
    image: absolute(artist.image.src),
    ...(artist.role ? { jobTitle: artist.role } : {}),
    // "Bahrain" in the approved record means based-in, not nationality:
    // homeLocation mirrors that, nationality is deliberately not stated.
    ...(artist.based ? { homeLocation: { "@type": "Country", name: artist.based } } : {}),
  };
}

/** ProfilePage node for an artist profile page (Stage 4). */
export function profilePageJsonLd(artist: Artist) {
  const url = absolute(`/artists/${artist.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${artist.name} — Artist profile`,
    url,
    inLanguage: "en",
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
    mainEntity: { "@type": "Person", name: artist.name, url },
  };
}

/**
 * VisualArtwork node for an artwork page (Stages 3 and 5).
 * `artist` is passed only when an approved artist record matches the work's
 * credited artist, so the creator URL links the right entity. House works
 * credited to THALÉVORA keep the brand as creator — they are not attributed
 * to J. VEYRA in structured data.
 */
export function visualArtworkJsonLd(artwork: Artwork, artist?: Artist) {
  const isHouseWork = artwork.artist === site.name;
  const creator = isHouseWork
    ? { "@type": "Organization", name: site.name, url: site.url }
    : {
        "@type": "Person",
        name: artwork.artist,
        ...(artist ? { url: absolute(`/artists/${artist.slug}/`) } : {}),
      };

  return {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: artwork.title,
    identifier: artwork.id,
    creator,
    ...(artwork.medium ? { artMedium: artwork.medium } : {}),
    description: artwork.story,
    image: absolute(artwork.image.src),
    url: absolute(`/works/${artwork.slug}/`),
    // No date is emitted while the record's year is null: a publication date
    // is not an artwork date, and no year may be invented (Stage 5).
    ...(artwork.year ? { dateCreated: `${artwork.year}-01-01` } : {}),
    copyrightNotice: artwork.rights,
  };
}

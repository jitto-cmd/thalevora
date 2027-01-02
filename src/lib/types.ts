/**
 * Content model types — the controlling shapes for every record in src/content.
 * Field rules follow THALÉVORA Website Master Plan §5 (Artwork catalogue and content model).
 */

export type ContentStatus = "placeholder" | "draft" | "approved";

export type Availability = "enquire" | "available" | "placed" | "sold" | "unavailable";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  rights: string;
}

export interface Artwork {
  /** Permanent internal ID, e.g. BH-003. Never reused. */
  id: string;
  /** Stable lowercase URL slug. Changing it requires a redirect plan. */
  slug: string;
  title: string;
  artist: string;
  year: string | null;
  collection: string | null;
  country: string | null;
  medium: string | null;
  processDisclosure: string | null;
  dimensions: string | null;
  edition: string | null;
  availability: Availability;
  contentStatus: ContentStatus;
  image: ImageAsset;
  story: string;
  storyNote: string;
  rights: string;
}

export interface Artist {
  slug: string;
  name: string;
  displayName: string;
  role: string;
  based: string | null;
  contentStatus: ContentStatus;
  bio: string;
  /** Artist statement — null until the artist supplies and approves one. */
  statement: string | null;
  media: string[];
  image: ImageAsset;
  links: { label: string; url: string }[];
  representation: string;
}

export type StoryBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "note"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "link"; href: string; text: string };

export interface Story {
  slug: string;
  title: string;
  standfirst: string;
  pillar: string;
  author: string;
  date: string;
  contentStatus: ContentStatus;
  leadImage: ImageAsset | null;
  relatedArtworks: string[];
  blocks: StoryBlock[];
  sources: { label: string; url: string }[];
}

/** Public certificate register entry. NEVER add purchaser or contact data. */
export interface CertificateRecord {
  certificateId: string;
  artworkId: string;
  artworkTitle: string;
  collection: string | null;
  productionRef: string | null;
  medium: string | null;
  dimensions: string | null;
  editionStatus: string | null;
  issueDate: string | null;
}

export interface Site {
  name: string;
  nameAscii: string;
  tagline: string;
  taglineUpper: string;
  positioning: string;
  positioningLong: string;
  coreIdeas: string[];
  /** PENDING-CONFIRMATION: canonical hostname before launch. */
  url: string;
  /** PENDING-CONFIRMATION: monitored enquiry address before launch. */
  email: string;
  location: string;
  /** PENDING-CONFIRMATION: official profiles. Empty string = intentionally hidden. */
  instagram: string;
  facebook: string;
  pinterest: string;
  enquiriesNote: string;
}

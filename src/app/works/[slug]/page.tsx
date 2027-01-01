import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { StatusNotice } from "@/components/StatusNotice";
import enquiries from "@/content/enquiries.json";
import { artists, getArtwork, isPublicArtwork, publicArtworks, relatedArtworks } from "@/lib/content";
import { breadcrumbJsonLd, visualArtworkJsonLd } from "@/lib/jsonld";
import { artworkEnquiryBody, mailto } from "@/lib/mail";
import { metaDescription } from "@/lib/meta";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return publicArtworks.map((artwork) => ({ slug: artwork.slug }));
}

/** Match the credited artist to an approved artist record, if one exists.
 * House works credited to THALÉVORA match no artist record and are never
 * linked to (or attributed to) J. VEYRA — brand and artist stay distinct. */
function artistRecordFor(artistCredit: string) {
  const key = artistCredit.replace(/\s+/g, "").toLowerCase();
  return artists.find((a) => a.name.replace(/\s+/g, "").toLowerCase() === key);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork || !isPublicArtwork(artwork)) return {};

  // ── Canonical URL for the artwork page
  const canonicalPath = `/works/${artwork.slug}/`;

  // House works credit THALÉVORA as the artist; the root layout title
  // template already appends the brand, so skip the duplicate suffix
  // ("X — THALÉVORA — THALÉVORA").
  const pageTitle =
    artwork.artist === site.name ? artwork.title : `${artwork.title} — ${artwork.artist}`;

  // Search snippet: the full statement stays on the page; the meta
  // description is trimmed to crawlable length (Stage Two).
  const description = metaDescription(artwork.story);

  // ── Next.js page metadata (title, description, OG, Twitter) ────
  // Structured data is rendered in the page body below via <JsonLd/>:
  // the Next.js Metadata API ignores a `jsonLd` key, so it cannot be
  // returned from here (Global Search Visibility Programme §6).
  return {
    title: pageTitle,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: pageTitle,
      description,
      url: canonicalPath,
      siteName: "THALÉVORA",
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: artwork.image.src,
          width: artwork.image.width,
          height: artwork.image.height,
          alt: artwork.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [artwork.image.src],
    },
  };
}

const availabilityLabel: Record<string, string> = {
  enquire: "Enquiry welcome",
  available: "Available",
  placed: "Placed / on display",
  sold: "Sold",
  unavailable: "Unavailable",
};

export default async function ArtworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artwork = getArtwork(slug);
  if (!artwork || !isPublicArtwork(artwork)) notFound();

  const collector = enquiries.pathways.find((p) => p.id === "collector")!;
  const facts: Array<[string, string]> = [
    ["Reference", artwork.id],
    ["Artist", artwork.artist],
    ...(artwork.year ? ([["Year", artwork.year]] as Array<[string, string]>) : []),
    ...(artwork.collection ? ([["Collection", artwork.collection]] as Array<[string, string]>) : []),
    ...(artwork.country ? ([["Place", artwork.country]] as Array<[string, string]>) : []),
    ...(artwork.medium ? ([["Medium", artwork.medium]] as Array<[string, string]>) : []),
    ...(artwork.processDisclosure
      ? ([["Production method", artwork.processDisclosure]] as Array<[string, string]>)
      : []),
    ...(artwork.dimensions ? ([["Dimensions", artwork.dimensions]] as Array<[string, string]>) : []),
    ...(artwork.edition ? ([["Edition", artwork.edition]] as Array<[string, string]>) : []),
    ["Availability", availabilityLabel[artwork.availability] ?? artwork.availability],
  ];

  const enquiryHref = mailto(
    `${collector.subject} — ${artwork.id}`,
    artworkEnquiryBody(artwork.id, artwork.title, collector.body),
  );

  const related = relatedArtworks(artwork);
  const artistRecord = artistRecordFor(artwork.artist);
  const canonicalPath = `/works/${artwork.slug}/`;

  return (
    <>
      <JsonLd
        data={[
          visualArtworkJsonLd(artwork, artistRecord),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Works", path: "/works/" },
            { name: artwork.title, path: canonicalPath },
          ]),
        ]}
      />
      <div className="shell page-head">
        <p className="eyebrow page-head__eyebrow">{artwork.collection ?? "Selected work"}</p>
        <h1 className="work-detail__title">{artwork.title}</h1>
        <p className="work-detail__byline">
          {artistRecord ? (
            <Link className="work-detail__artist" href={`/artists/${artistRecord.slug}/`}>
              {artwork.artist}
            </Link>
          ) : (
            <span className="work-detail__artist">{artwork.artist}</span>
          )}
          {artwork.year ? ` · ${artwork.year}` : ""}
        </p>
      </div>

      <div className="shell page-section">
        <div className="work-detail">
          <div>
            <div className="work-detail__frame">
              <img
                src={artwork.image.src}
                width={artwork.image.width}
                height={artwork.image.height}
                alt={artwork.image.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <a
              className="work-detail__zoom"
              href={artwork.image.src}
              target="_blank"
              rel="noopener"
            >
              View full image
            </a>
          </div>

          <div>
            <StatusNotice status={artwork.contentStatus} />

            <dl className="facts">
              {facts.map(([key, value]) => (
                <div className="facts__row" key={key}>
                  <dt className="facts__key">{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <p className="work-detail__story">{artwork.story}</p>

            <div className="work-detail__actions">
              {enquiryHref ? (
                <a className="arrow-link" href={enquiryHref}>
                  <span>{collector.cta}</span>
                  <span className="arrow-link__glyph" aria-hidden="true">
                    →
                  </span>
                </a>
              ) : (
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem" }}>
                  Enquiry contact details will be published once the mailbox is operational.
                </p>
              )}
              <ArrowLink href="/certificates/" variant="plain">
                How certificates work
              </ArrowLink>
            </div>

            <p className="work-detail__rights">
              {artwork.rights} Reproduction of this work requires the rights holder&rsquo;s
              permission.
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="related" aria-labelledby="related-title">
            <h2 className="related__title" id="related-title">
              Related works
            </h2>
            <div className="works-grid">
              {related.map((item) => (
                <ArtworkCard key={item.slug} artwork={item} headingLevel="h3" />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}

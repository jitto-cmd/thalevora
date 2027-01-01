import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArrowLink } from "@/components/ArrowLink";
import { JsonLd } from "@/components/JsonLd";
import { StatusNotice } from "@/components/StatusNotice";
import { artists, artworksByArtist, getArtist } from "@/lib/content";
import { breadcrumbJsonLd, personJsonLd, profilePageJsonLd } from "@/lib/jsonld";
import { mailto } from "@/lib/mail";
import { pageMeta } from "@/lib/meta";
import enquiries from "@/content/enquiries.json";

export const dynamicParams = false;

export function generateStaticParams() {
  return artists.map((artist) => ({ slug: artist.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) return {};
  return pageMeta({
    title: artist.name,
    description: artist.bio,
    path: `/artists/${artist.slug}/`,
  });
}

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = getArtist(slug);
  if (!artist) notFound();

  const works = artworksByArtist(artist.displayName);
  const general = enquiries.pathways.find((p) => p.id === "general")!;

  return (
    <>
      <JsonLd
        data={[
          personJsonLd(artist),
          profilePageJsonLd(artist),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Artists", path: "/artists/" },
            { name: artist.name, path: `/artists/${artist.slug}/` },
          ]),
        ]}
      />
      <div className="shell page-section" style={{ paddingTop: "var(--section-y)" }}>
      <div className="artist-detail">
        <aside className="artist-detail__aside">
          <div className="artist-card__frame">
            <img
              src={artist.image.src}
              width={artist.image.width}
              height={artist.image.height}
              alt={artist.image.alt}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <p className="artist-detail__meta">
            {[artist.role, artist.based].filter(Boolean).join(" · ")}
          </p>
          <p className="artist-detail__meta">{artist.media.join(" · ")}</p>
        </aside>

        <div>
          <p className="eyebrow page-head__eyebrow">Artist</p>
          <h1 className="artist-detail__name" style={{ marginTop: "1rem" }}>
            {artist.name}
          </h1>

          <div style={{ marginTop: "clamp(1.5rem, 3vw, 2.25rem)" }}>
            <StatusNotice status={artist.contentStatus} />
          </div>

          {artist.statement ? (
            <p className="artist-detail__statement" style={{ marginTop: "1.5rem" }}>
              {artist.statement}
            </p>
          ) : null}

          <p className="artist-feature__text" style={{ marginTop: "1.5rem", maxWidth: "62ch" }}>
            {artist.bio}
          </p>

          {artist.links.length > 0 ? (
            <ul className="pathway__info" style={{ marginTop: "1.5rem" }}>
              {artist.links.map((link) => (
                <li key={link.url}>
                  <a href={link.url} rel="noopener noreferrer" target="_blank">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          <div style={{ marginTop: "clamp(2rem, 4vw, 2.75rem)" }}>
            {mailto(general.subject, general.body) ? (
              <ArrowLink href={mailto(general.subject, general.body) as string} variant="plain">
                Contact THALÉVORA about this artist
              </ArrowLink>
            ) : (
              <p style={{ margin: 0, color: "var(--muted)", fontSize: "0.92rem" }}>
                Contact details will be published once the mailbox is operational.
              </p>
            )}
          </div>

          <p className="artist-detail__representation">{artist.representation}</p>
        </div>
      </div>

      {works.length > 0 ? (
        <section className="related" aria-labelledby="works-title">
          <h2 className="related__title" id="works-title">
            Selected works
          </h2>
          <div className="works-grid">
            {works.map((artwork) => (
              <ArtworkCard key={artwork.slug} artwork={artwork} headingLevel="h3" />
            ))}
          </div>
        </section>
      ) : null}

      <div className="article__foot">
        <ArrowLink href="/artists/" variant="plain">
          All artists
        </ArrowLink>
        <ArrowLink href="/enquire/" variant="plain">
          Enquire about a work
        </ArrowLink>
      </div>
      </div>
    </>
  );
}

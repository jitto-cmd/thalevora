import { ArtworkCard } from "@/components/ArtworkCard";
import { ArrowLink } from "@/components/ArrowLink";
import { BrushRule } from "@/components/BrushRule";
import { JsonLd } from "@/components/JsonLd";
import { artists, homepageGallery, homepageHero } from "@/lib/content";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { BRAND_DESCRIPTION, pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: `${site.name} — ${site.tagline}`,
  description: BRAND_DESCRIPTION,
  path: "/",
});

const founderArtist = artists[0];
const featuredArtwork = homepageHero;
const galleryWorks = homepageGallery;

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: `${site.name} — ${site.tagline}`, description: BRAND_DESCRIPTION, path: "/" }),
          breadcrumbJsonLd([{ name: "Home", path: "/" }]),
        ]}
      />
      {/* 2 — Hero: deep teal field, featured artwork left, restrained type right */}
      <section className="hero on-dark" aria-labelledby="hero-title">
        <div className="hero__inner">
          <div className="hero__frame">
            <link
              rel="preload"
              as="image"
              href={featuredArtwork.image.src}
              fetchPriority="high"
            />
            <img
              src={featuredArtwork.image.src}
              width={featuredArtwork.image.width}
              height={featuredArtwork.image.height}
              alt={featuredArtwork.image.alt}
              fetchPriority="high"
              decoding="async"
            />
          </div>

          <div>
            <p className="eyebrow hero__eyebrow">
              {site.name} / {site.location}
            </p>
            <BrushRule className="hero__rule" />
            <h1 className="hero__title" id="hero-title">
              A world of art.
              <br />
              A world of stories.
            </h1>
            <p className="hero__work-title">{featuredArtwork.title}</p>
            <p className="hero__meta">
              {[featuredArtwork.artist, featuredArtwork.year].filter(Boolean).join(" · ")}
            </p>
            <p className="hero__story">{featuredArtwork.story}</p>
            <div className="hero__cta">
              <ArrowLink href={`/works/${featuredArtwork.slug}/`} variant="light">
                Read its story
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3 + 4 — Selected works: staggered three-work composition */}
      <section className="now-hanging" aria-labelledby="now-hanging-title">
        <div className="shell section-head">
          <h2 className="section-head__title" id="now-hanging-title">
            Selected works
          </h2>
          <p className="section-head__line">
            A considered selection from the THALÉVORA catalogue.
          </p>
        </div>

        <div className="now-hanging__band">
          <div className="shell gallery">
            {galleryWorks.map((artwork) => (
              <ArtworkCard key={artwork.slug} artwork={artwork} />
            ))}
          </div>
          <div className="shell see-all">
            <ArrowLink href="/works/" variant="plain">
              See all works
            </ArrowLink>
          </div>
        </div>
      </section>

      {/* 5 — Artist story: split panel */}
      <section className="artist-feature" aria-labelledby="artist-feature-title">
        <div className="artist-feature__media">
          <img
            src={founderArtist.image.src}
            width={founderArtist.image.width}
            height={founderArtist.image.height}
            alt={founderArtist.image.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="artist-feature__body">
          <p className="eyebrow artist-feature__eyebrow">
            Artist / {founderArtist.displayName}
          </p>
          <h2 className="artist-feature__title" id="artist-feature-title">
            Look closer, then read why it was made.
          </h2>
          <p className="artist-feature__text">{founderArtist.bio}</p>
          <BrushRule className="artist-feature__rule" />
          <ArrowLink href={`/artists/${founderArtist.slug}/`} variant="plain">
            Meet {founderArtist.displayName}
          </ArrowLink>
        </div>
      </section>

      {/* 6 — Certificate record: quiet stone band, no decorative fake control */}
      <section className="certificate-band" aria-labelledby="certificate-band-title">
        <div className="certificate-band__inner">
          <div className="certificate-band__seal">
            <img
              src="/brand/thalevora-seal.png"
              width={1200}
              height={1220}
              alt="THALÉVORA certificate seal"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h2 className="certificate-band__title" id="certificate-band-title">
              Published certificate records can be checked
            </h2>
            <p className="certificate-band__text">
              Where a certificate has been issued, it carries a unique reference corresponding to its physical print
              and production record. Contact THALÉVORA to request a record check.
            </p>
            <div className="certificate-band__link">
              <ArrowLink href="/certificates/">Certificate verification enquiries</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}




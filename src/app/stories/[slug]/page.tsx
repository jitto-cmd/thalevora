import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkCard } from "@/components/ArtworkCard";
import { ArrowLink } from "@/components/ArrowLink";
import { StatusNotice } from "@/components/StatusNotice";
import { StoryBody } from "@/components/StoryBody";
import { formatDate, getArtwork, getStory, isPublicArtwork, stories } from "@/lib/content";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return pageMeta({
    title: story.title,
    description: story.standfirst,
    path: `/stories/${story.slug}/`,
    type: "article",
  });
}

const articleJsonLd = (story: ReturnType<typeof getStory>) => {
  if (!story) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.standfirst,
    datePublished: story.date,
    author: { "@type": "Organization", name: story.author },
    publisher: { "@type": "Organization", name: "THALÉVORA" },
    mainEntityOfPage: `${site.url}/stories/${story.slug}/`,
  };
};

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  const related = story.relatedArtworks
    .map((artworkSlug) => getArtwork(artworkSlug))
    .filter(
      (artwork): artwork is NonNullable<typeof artwork> =>
        artwork !== undefined && isPublicArtwork(artwork),
    );

  const jsonLd = articleJsonLd(story);

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}

      <header className="shell page-head">
        <p className="eyebrow page-head__eyebrow">{story.pillar}</p>
        <h1 className="page-head__title">{story.title}</h1>
        <p className="page-head__standfirst">{story.standfirst}</p>
        <p className="article__meta" style={{ marginTop: "1.5rem" }}>
          <span>{story.author}</span>
          <span>{formatDate(story.date)}</span>
        </p>
      </header>

      <div className="shell page-section">
        <StatusNotice status={story.contentStatus} />

        {story.leadImage ? (
          <figure className="article__lead">
            <img
              src={story.leadImage.src}
              width={story.leadImage.width}
              height={story.leadImage.height}
              alt={story.leadImage.alt}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="article__caption">{story.leadImage.rights}</figcaption>
          </figure>
        ) : null}

        <div className="article__body">
          <StoryBody blocks={story.blocks} />
        </div>

        {story.sources.length > 0 ? (
          <section className="sources" aria-labelledby="sources-title">
            <h2 className="sources__title" id="sources-title">
              Sources and references
            </h2>
            <ol>
              {story.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener noreferrer" target="_blank">
                    {source.label}
                  </a>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section className="related" aria-labelledby="related-title">
            <h2 className="related__title" id="related-title">
              Works referenced in this story
            </h2>
            <div className="works-grid">
              {related.map((artwork) => (
                <ArtworkCard key={artwork.slug} artwork={artwork} headingLevel="h3" />
              ))}
            </div>
          </section>
        ) : null}

        <div className="article__foot">
          <ArrowLink href="/stories/" variant="plain">
            All stories
          </ArrowLink>
          <Link href="/works/">Browse the works</Link>
        </div>
      </div>
    </>
  );
}

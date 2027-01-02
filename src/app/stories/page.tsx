import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { formatDate, getArtwork, isPublicArtwork, stories } from "@/lib/content";
import type { Story } from "@/lib/types";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/meta";

const description =
  "Artwork stories, place and culture essays, artist conversations and practical collecting notes from THALÉVORA.";

export const metadata = pageMeta({
  title: "Stories",
  description,
  path: "/stories/",
});

/**
 * Returns the first public related artwork's image for a story, if one exists.
 * Thumbnails reuse the existing approved artwork assets; no new imagery is created.
 */
function storyThumbnail(story: Story) {
  for (const slug of story.relatedArtworks) {
    const artwork = getArtwork(slug);
    if (artwork && isPublicArtwork(artwork)) {
      return artwork.image;
    }
  }
  return null;
}

export default function StoriesPage() {
  const [featured, ...rest] = stories;
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Stories", description, path: "/stories/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Stories", path: "/stories/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Editorial"
        title="Stories"
        standfirst="Artwork stories, place and culture essays and practical notes on collecting. Fewer pieces, published only when they are ready."
        className="page-head--editorial"
      />
      <div className="shell page-section stories-index">
        <article className="story-index__item story-index__item--featured">
          <div className="story-index__lead">
            <p className="story-index__meta">{featured.pillar}</p>
            <h2 className="story-index__title">
              <Link href={`/stories/${featured.slug}/`}>{featured.title}</Link>
            </h2>
          </div>
          <div className="story-index__aside">
            <p className="story-index__standfirst">{featured.standfirst}</p>
            <p className="story-index__date">
              {formatDate(featured.date)} · {featured.author}
            </p>
          </div>
        </article>
        <ul className="story-index">
          {rest.map((story) => {
            const image = storyThumbnail(story);
            return (
              <li
                className={image ? "story-index__item" : "story-index__item story-index__item--no-media"}
                key={story.slug}
              >
                {image ? (
                  <>
                    <img
                      className="story-index__thumb"
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="story-index__body">
                      <p className="story-index__meta">{story.pillar}</p>
                      <h2 className="story-index__title">
                        <Link href={`/stories/${story.slug}/`}>{story.title}</Link>
                      </h2>
                      <p className="story-index__standfirst">{story.standfirst}</p>
                      <p className="story-index__date">
                        {formatDate(story.date)} · {story.author}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="story-index__lead">
                      <p className="story-index__meta">{story.pillar}</p>
                      <h2 className="story-index__title">
                        <Link href={`/stories/${story.slug}/`}>{story.title}</Link>
                      </h2>
                    </div>
                    <div className="story-index__aside">
                      <p className="story-index__standfirst">{story.standfirst}</p>
                      <p className="story-index__date">
                        {formatDate(story.date)} · {story.author}
                      </p>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

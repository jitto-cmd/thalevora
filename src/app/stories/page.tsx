import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { formatDate, stories } from "@/lib/content";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Stories",
  description:
    "Artwork stories, place and culture essays, artist conversations and practical collecting notes from THALÉVORA.",
  path: "/stories/",
});

export default function StoriesPage() {
  return (
    <>
      <PageHead
        eyebrow="Editorial"
        title="Stories"
        standfirst="Artwork stories, place and culture essays and practical notes on collecting. Fewer pieces, published only when they are ready."
      />
      <div className="shell page-section">
        <ul className="story-index">
          {stories.map((story) => (
            <li className="story-index__item" key={story.slug}>
              <p className="story-index__meta">{story.pillar}</p>
              <h2 className="story-index__title">
                <Link href={`/stories/${story.slug}/`}>{story.title}</Link>
              </h2>
              <p className="story-index__standfirst">{story.standfirst}</p>
              <p className="story-index__date">
                {formatDate(story.date)} · {story.author}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

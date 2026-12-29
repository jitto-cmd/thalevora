import Link from "next/link";
import type { StoryBlock } from "@/lib/types";

/** Renders the structured editorial body of a story or artist statement. */
export function StoryBody({ blocks }: { blocks: StoryBlock[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case "h2":
            return <h2 key={index}>{block.text}</h2>;
          case "note":
            return (
              <p className="note" key={index}>
                {block.text}
              </p>
            );
          case "ul":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "link":
            return (
              <p key={index}>
                <Link href={block.href}>{block.text}</Link>
              </p>
            );
          default:
            return <p key={index}>{block.text}</p>;
        }
      })}
    </div>
  );
}

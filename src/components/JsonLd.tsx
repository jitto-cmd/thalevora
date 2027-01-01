/**
 * Renders Schema.org structured data as a JSON-LD script tag.
 *
 * Structured data is emitted here rather than through the Next.js Metadata
 * API, which ignores a `jsonLd` key on page metadata (Global Search
 * Visibility Programme §6 — structured data must actually render).
 *
 * `<` is escaped to its unicode equivalent per the Next.js JSON-LD guide, so
 * approved copy can never break out of the script element.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

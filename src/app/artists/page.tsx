import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHead } from "@/components/PageHead";
import { artists } from "@/lib/content";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/meta";

const description =
  "Artists shown by THALÉVORA, with permission and approved profiles. J.VEYRA is the founder's artistic identity.";

export const metadata = pageMeta({
  title: "Artists",
  description,
  path: "/artists/",
});

export default function ArtistsPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageJsonLd({ title: "Artists", description, path: "/artists/" }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Artists", path: "/artists/" },
          ]),
        ]}
      />
      <PageHead
        eyebrow="Artists"
        title="Artists"
        standfirst="Profiles published only with consent and accurate attribution. J.VEYRA is the founder's artistic identity; no independent artist is represented by THALÉVORA at this time."
      />
      <div className="shell page-section">
        {artists.map((artist) => (
          <Link className="artist-card" href={`/artists/${artist.slug}/`} key={artist.slug}>
            <div className="artist-card__frame">
              <img
                src={artist.image.src}
                width={artist.image.width}
                height={artist.image.height}
                alt={artist.image.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h2 className="artist-card__name">{artist.name}</h2>
              <p className="artist-card__role">
                {[artist.role, artist.based].filter(Boolean).join(" · ")}
              </p>
              <p className="artist-card__bio">{artist.bio}</p>
            </div>
          </Link>
        ))}

        <p className="note" style={{ marginTop: "clamp(2rem, 4vw, 3rem)" }}>
          Independent artists are added only after written permission and a recorded commercial
          relationship. Until then, this page stays deliberately short.
        </p>
      </div>
    </>
  );
}

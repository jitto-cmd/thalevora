import type { Metadata } from "next";
import { site } from "@/lib/site";

/** One consistent social preview image: the approved BH-001 artwork, not a mock-up crop. */
export const SOCIAL_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Pearl Legacy — a pearl in an open shell, a dhow and a stone fort at sunset (THALÉVORA).",
};

interface PageMetaInput {
  title: string;
  description: string;
  /** Route path including trailing slash, e.g. "/works/". */
  path: string;
  image?: typeof SOCIAL_IMAGE;
  type?: "website" | "article";
}

/**
 * Canonical metadata for every indexable page: unique title, unique description,
 * absolute canonical URL and social preview (Master Plan §10).
 */
export function pageMeta({ title, description, path, image = SOCIAL_IMAGE, type = "website" }: PageMetaInput): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_GB",
      type,
      images: [{ url: image.url, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

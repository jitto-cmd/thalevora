import type { Metadata } from "next";
import { site } from "@/lib/site";

/** One consistent social preview image: the approved BH-001 artwork, not a mock-up crop. */
export const SOCIAL_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "The Pearl Legacy — a pearl in an open shell, a dhow and a stone fort at sunset (THALÉVORA).",
};

/**
 * Factual brand description for search snippets and structured data
 * (Global Search Visibility Programme §4). Says what THALÉVORA is, where it
 * operates and what it does — nothing invented (no address, gallery,
 * exhibitions, partnerships or credentials).
 */
export const BRAND_DESCRIPTION =
  "THALÉVORA is a contemporary art house presenting luxury contemporary fine art and curated collections, with its initial market in Bahrain and international reach.";

/**
 * Search-snippet length control. Approved editorial copy is never altered:
 * this only collapses whitespace and trims the copy used for the meta
 * description so long statements are not truncated arbitrarily by search
 * engines (Stage Two — meta description length).
 */
export function metaDescription(text: string, max = 165): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;

  // Prefer complete sentences up to the limit.
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [];
  let out = "";
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  out = out.trim();
  if (out.length >= 70) return out;

  // A single long sentence: cut at a word boundary.
  const cut = clean.slice(0, max);
  const boundary = cut.lastIndexOf(" ");
  return `${cut.slice(0, boundary > 0 ? boundary : cut.length).trim()}…`;
}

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

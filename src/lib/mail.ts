import { site } from "@/lib/site";

/**
 * Builds a prefilled mailto: link.
 * Static hosting cannot process form submissions, so every enquiry route is
 * a well-formed email link (Master Plan §8).
 */
export function mailto(subject: string, body: string, address: string = site.email): string {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Body used when an enquiry is about one specific artwork. */
export function artworkEnquiryBody(artworkRef: string, title: string, template: string): string {
  return template.replace(
    "Artwork reference:",
    `Artwork reference: ${artworkRef} — ${title}`,
  );
}

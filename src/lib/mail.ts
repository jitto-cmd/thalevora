import { site } from "@/lib/site";

/**
 * Builds a prefilled mailto: link, or returns null when no operational contact
 * address is published (Final Correction §8: do not publish a contact email
 * until its mailbox is operational).
 */
export function mailto(subject: string, body: string, address: string = site.email): string | null {
  const target = address.trim();
  if (!target) return null;
  return `mailto:${target}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Body used when an enquiry is about one specific artwork. */
export function artworkEnquiryBody(artworkRef: string, title: string, template: string): string {
  return template.replace(
    "Artwork reference:",
    `Artwork reference: ${artworkRef} — ${title}`,
  );
}

import type { Site } from "@/lib/types";
import siteJson from "@/content/site.json";

/**
 * Site-wide identity values.
 * `email` is intentionally empty until the mailbox is confirmed operational
 * (Final Correction §8). When empty, the site must not publish a mailto link.
 */
export const site: Site = siteJson as unknown as Site;

/** Primary navigation. Items are hidden until their page contains real content. */
export const primaryNav = [
  { href: "/works/", label: "Works" },
  { href: "/stories/", label: "Stories" },
  { href: "/artists/", label: "Artists" },
  // /exhibitions/ is intentionally absent: no confirmed exhibitions exist yet
  // (Master Plan §4 — "Do not expose empty pages").
  { href: "/certificates/", label: "Certificates" },
  { href: "/enquire/", label: "Enquire" },
] as const;

export const footerNav = [
  { href: "/works/", label: "Works" },
  { href: "/stories/", label: "Stories" },
  { href: "/artists/", label: "Artists" },
  { href: "/certificates/", label: "Certificates" },
  { href: "/enquire/", label: "Enquire" },
  { href: "/privacy/", label: "Privacy" },
] as const;

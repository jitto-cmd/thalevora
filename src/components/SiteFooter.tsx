import Link from "next/link";
import { footerNav, site } from "@/lib/site";

/*
 * Monochrome outline glyphs — warm ivory, gold on hover/focus via
 * currentColor. Official profiles only; no placeholder links.
 */
function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.35" cy="6.65" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M11.1 17.4v-7c0-1.7 1-2.8 2.6-2.8.8 0 1.5.3 2.1.9" />
      <path d="M9.5 12.5h4.4" />
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="8.75" />
      <path d="M10.1 17.5V7.4h2.4a2.85 2.85 0 0 1 0 5.7h-2.4" />
      <path d="M10.1 17.5c.4 1 1.4 1.7 2.6 1.7" />
    </svg>
  );
}

/**
 * Near-black footer: wordmark and tagline left; concise navigation and
 * contact route right; a quiet icon row for the confirmed official social
 * profiles between the navigation and the copyright line (Master Plan A³
 * and A¹⁰ — no invented profiles).
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <div className="site-footer__wordmark">{site.name}</div>
          <p className="site-footer__tagline">{site.tagline}</p>
        </div>

        <div className="site-footer__right">
          <p className="site-footer__note">{site.enquiriesNote}</p>

          <ul className="site-footer__links">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/enquire/">Contact</Link>
            </li>
          </ul>

          <nav className="site-footer__social" aria-label="Social media">
            {site.instagram ? (
              <a
                href={site.instagram}
                aria-label="THALÉVORA on Instagram"
                rel="me noopener noreferrer"
                target="_blank"
              >
                <InstagramIcon />
              </a>
            ) : null}
            {site.facebook ? (
              <a
                href={site.facebook}
                aria-label="THALÉVORA on Facebook"
                rel="me noopener noreferrer"
                target="_blank"
              >
                <FacebookIcon />
              </a>
            ) : null}
            {site.pinterest ? (
              <a
                href={site.pinterest}
                aria-label="THALÉVORA on Pinterest"
                rel="me noopener noreferrer"
                target="_blank"
              >
                <PinterestIcon />
              </a>
            ) : null}
          </nav>
        </div>
      </div>

      <div className="site-footer__legal">
        © {year} {site.name}. All published works are presented with available attribution, medium and provenance information. Planned commercial channel: registered partner art galleries and concept stores.
      </div>
    </footer>
  );
}
import Link from "next/link";
import { footerNav, site } from "@/lib/site";

/**
 * Near-black footer: wordmark and tagline left; concise navigation and
 * contact route right. Social links appear only once official URLs exist
 * — no invented profiles (Master Plan A³ and A¹⁰).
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
          </ul>

          <ul className="site-footer__links">
            {site.instagram ? (
              <li>
                <a href={site.instagram} rel="me noopener noreferrer" target="_blank">
                  Instagram
                </a>
              </li>
            ) : null}
            {site.facebook ? (
              <li>
                <a href={site.facebook} rel="me noopener noreferrer" target="_blank">
                  Facebook
                </a>
              </li>
            ) : null}
            <li>
              <Link href="/enquire/">Contact</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__legal">
        © {year} {site.name}. All published works are presented with available attribution, medium and provenance information. Planned commercial channel: registered partner art galleries and concept stores.
      </div>
    </footer>
  );
}
import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND_DESCRIPTION, SOCIAL_IMAGE } from "@/lib/meta";
import { webSiteJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import "@/styles/site.css";
import "@/styles/tokens.css";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.nameAscii,
  url: site.url,
  logo: `${site.url}/brand/thalevora-header-logo.png`,
  slogan: site.tagline,
  description: site.positioningLong,
  ...(site.email ? { email: site.email } : {}),
};
// Schema.org Organization structured data: reflects THALÉVORA as a brand/creative imprint,
// not as an incorporated company or registered gallery. No falsely imputed legal status.

// Organization + WebSite on every page (Global Search Visibility Programme §4).
const siteJsonLd = [organizationJsonLd, webSiteJsonLd()];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description: BRAND_DESCRIPTION,
  applicationName: site.name,
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: BRAND_DESCRIPTION,
    images: [
      {
        url: SOCIAL_IMAGE.url,
        width: SOCIAL_IMAGE.width,
        height: SOCIAL_IMAGE.height,
        alt: SOCIAL_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: BRAND_DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Critical fonts are preloaded; everything else is loaded by the browser as needed. */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/cormorant-garamond.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/inter.woff2"
          crossOrigin="anonymous"
        />

        <JsonLd data={siteJsonLd} />

        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

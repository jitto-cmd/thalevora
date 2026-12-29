import type { NextConfig } from "next";

/**
 * THALÉVORA — static export for GitHub Pages.
 *
 * GitHub Pages serves static files only: no API routes, no server actions,
 * no request-time rendering, no middleware, no ISR. Every route in this site
 * is pre-rendered at build time from committed content.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // No image optimisation server is available on GitHub Pages.
    unoptimized: true,
  },
  // If the site is ever served from a project repository
  // (username.github.io/repository/), set basePath here — see README.
};

export default nextConfig;

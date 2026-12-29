import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  ...coreWebVitals,
  ...typescript,
  {
    rules: {
      // This site is a static export for GitHub Pages: there is no image
      // optimisation server, so the plan requires plain <img> elements with
      // explicit width/height and build-time derivatives (Master Plan §9).
      "@next/next/no-img-element": "off",
    },
  },
];

export default config;

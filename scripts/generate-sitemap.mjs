/* Generates out/sitemap.xml from the static export produced by `next build`.
   Run automatically via the postbuild script. */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const site = JSON.parse(await readFile("src/content/site.json", "utf8"));
const stories = JSON.parse(await readFile("src/content/stories.json", "utf8"));
const outDir = path.join(process.cwd(), "out");

/** Every directory that contains an index.html is a real, crawlable route. */
async function collectRoutes(dir, base = "") {
  const routes = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return routes;
  }

  if (entries.some((entry) => entry.isFile() && entry.name === "index.html")) {
    routes.push(base === "" ? "/" : `${base}/`);
  }

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith("_") || entry.name.startsWith(".")) {
      continue;
    }
    if (entry.name === "404") continue; // never index the not-found page
    const childBase = base === "" ? `/${entry.name}` : `${base}/${entry.name}`;
    routes.push(...(await collectRoutes(path.join(dir, entry.name), childBase)));
  }
  return routes;
}

function lastmodFor(route) {
  const story = stories.stories.find((item) => `/stories/${item.slug}/` === route);
  return story ? story.date : new Date().toISOString().slice(0, 10);
}

const routes = (await collectRoutes(outDir)).sort();

const entries = routes
  .map(
    (route) => `  <url>
    <loc>${site.url}${route}</loc>
    <lastmod>${lastmodFor(route)}</lastmod>
    <changefreq>${route === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${route === "/" ? "1.0" : route.split("/").length > 2 ? "0.7" : "0.8"}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;

await writeFile(path.join(outDir, "sitemap.xml"), sitemap, "utf8");
console.log(`sitemap.xml written with ${routes.length} route(s) for ${site.url}`);

/* robots.txt is generated from the same canonical host so the two can never drift. */
const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
await writeFile(path.join(outDir, "robots.txt"), robots, "utf8");
console.log(`robots.txt written for ${site.url}`);

/* Minimal static preview server for the production export in /out.
   Serves trailing-slash routes and GitHub Pages-style 404.html responses.
   Usage: npm run preview  (after npm run build) */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "out");
const port = Number(process.env.PORT ?? 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

async function resolveFile(urlPath) {
  const safePath = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const target = path.join(root, safePath);
  if (!target.startsWith(root)) return null;

  const direct = await stat(target).catch(() => null);
  if (direct?.isFile()) return target;

  if (direct?.isDirectory()) {
    const index = path.join(target, "index.html");
    if ((await stat(index).catch(() => null))?.isFile()) return index;
  }

  const withIndex = path.join(target, "index.html");
  if ((await stat(withIndex).catch(() => null))?.isFile()) return withIndex;

  return null;
}

createServer(async (request, response) => {
  const urlPath = new URL(request.url ?? "/", "http://localhost").pathname;
  const file = await resolveFile(urlPath);

  if (file) {
    const body = await readFile(file);
    response.writeHead(200, {
      "content-type": types[path.extname(file).toLowerCase()] ?? "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(body);
    return;
  }

  const notFound = path.join(root, "404.html");
  const body = await readFile(notFound).catch(() => Buffer.from("Not found"));
  response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
  response.end(body);
}).listen(port, () => {
  console.log(`THALÉVORA preview: http://localhost:${port}/`);
});

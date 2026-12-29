/* Downloads the two licensed web fonts used by THALÉVORA into /public/fonts.
   Fonts: Cormorant Garamond (display) and Inter (body), both under the SIL Open Font License 1.1.
   Run once: node scripts/download-fonts.mjs  */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

const FAMILIES = [
  { query: "Cormorant+Garamond:wght@400..500", prefix: "cormorant-garamond" },
  { query: "Inter:wght@400..500", prefix: "inter" },
];

const outDir = path.join(process.cwd(), "public", "fonts");
await mkdir(outDir, { recursive: true });

for (const family of FAMILIES) {
  const url = `https://fonts.googleapis.com/css2?family=${family.query}&display=swap`;
  const css = await fetch(url, { headers: { "User-Agent": UA } }).then((r) => r.text());

  // Blocks look like: /* latin */ @font-face { ... src: url(...) ... unicode-range: ... }
  const blocks = css.split("/*").slice(1);
  for (const block of blocks) {
    const subset = block.slice(0, block.indexOf("*/")).trim();
    if (subset !== "latin") continue; // É and basic punctuation live in the latin subset
    const src = /src:\s*url\(([^)]+)\)/.exec(block)?.[1];
    if (!src) continue;
    // One variable file per family, matching the src() in src/styles/tokens.css.
    const file = `${family.prefix}.woff2`;
    const bytes = await fetch(src, { headers: { "User-Agent": UA } }).then((r) =>
      r.arrayBuffer(),
    );
    await writeFile(path.join(outDir, file), Buffer.from(bytes));
    console.log(`saved ${file} (${bytes.byteLength} bytes)`);
  }
}

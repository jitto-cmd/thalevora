/* Content audit (Master Plan §17).
 *
 * Default mode reports the state of editorial content and never fails the build.
 * --strict mode exits non-zero while any record is below "approved", which is
 * what blocks the production deploy job until the founder signs content off.
 */
import { readFile } from "node:fs/promises";

const strict = process.argv.includes("--strict");
const read = (file) => readFile(new URL(`../src/content/${file}`, import.meta.url), "utf8").then(JSON.parse);

const [artworks, artists, stories, enquiries, site, registry] = await Promise.all([
  read("artworks.json"),
  read("artists.json"),
  read("stories.json"),
  read("enquiries.json"),
  read("site.json"),
  read("certificate-registry.json"),
]);

const VALID_STATUS = new Set(["placeholder", "draft", "approved"]);
const records = [
  ...artworks.artworks.map((r) => ({ kind: "artwork", ...r })),
  ...artists.artists.map((r) => ({ kind: "artist", ...r })),
  ...stories.stories.map((r) => ({ kind: "story", ...r })),
];

const problems = [];
const tally = { placeholder: 0, draft: 0, approved: 0 };

for (const record of records) {
  if (!VALID_STATUS.has(record.contentStatus)) {
    problems.push(`${record.kind} "${record.slug}" has an unknown contentStatus: ${record.contentStatus}`);
    continue;
  }
  tally[record.contentStatus] += 1;
  if (record.contentStatus !== "approved") {
    problems.push(`${record.kind} "${record.slug}" is ${record.contentStatus}`);
  }
}

// Public certificate register must never carry private data.
const ALLOWED_KEYS = new Set([
  "certificateId",
  "artworkId",
  "artworkTitle",
  "collection",
  "productionRef",
  "medium",
  "dimensions",
  "editionStatus",
  "issueDate",
]);
const FORBIDDEN_KEY_PATTERN = /(name|email|address|phone|payment|buyer|customer|note|ip|price)/i;

for (const [index, record] of registry.records.entries()) {
  for (const key of Object.keys(record)) {
    if (!ALLOWED_KEYS.has(key)) {
      problems.push(`registry record #${index + 1} exposes an unexpected field: ${key}`);
    }
    if (FORBIDDEN_KEY_PATTERN.test(key) && key !== "artworkTitle") {
      problems.push(`registry record #${index + 1} may contain private data: ${key}`);
    }
  }
  if (!record.certificateId || !record.artworkId || !record.artworkTitle) {
    problems.push(`registry record #${index + 1} is missing required public fields`);
  }
}

// PENDING-CONFIRMATION site values are reported so they are never forgotten.
const PLACEHOLDER_URL = "https://thalevora.com";
const PLACEHOLDER_EMAIL = "hello@thalevora.com";
const pending = [];
if (site.url === PLACEHOLDER_URL) pending.push(`canonical domain (${site.url})`);
if (site.email === PLACEHOLDER_EMAIL) pending.push(`contact email (${site.email})`);
if (!site.instagram) pending.push("Instagram URL");
if (!site.facebook) pending.push("Facebook URL");
if (!site.pinterest) pending.push("Pinterest URL");

// Enquiry routes must all be prefilled mailto links on a static host.
for (const pathway of enquiries.pathways) {
  if (!pathway.cta || !pathway.subject || !pathway.body) {
    problems.push(`enquiry pathway "${pathway.id}" is missing cta, subject or body`);
  }
}

console.log("THALÉVORA content audit");
console.log("----------------------");
console.log(`records: ${records.length}  approved: ${tally.approved}  draft: ${tally.draft}  placeholder: ${tally.placeholder}`);
console.log(`certificate records published: ${registry.records.length}`);
if (pending.length) console.log(`pending founder input: ${pending.join(", ")}`);

if (problems.length) {
  console.log(`\nunapproved or invalid content (${problems.length}):`);
  for (const problem of problems) console.log(`  - ${problem}`);
}

if (strict && problems.length) {
  console.log("\nSTRICT: production deployment is blocked until every record is approved.");
  process.exit(1);
}

if (strict) console.log("\nSTRICT: all content approved — deployment permitted.");

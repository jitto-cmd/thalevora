/* Content model tests — run with `npm test` (node --test). */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (file) =>
  readFile(new URL(`../src/content/${file}`, import.meta.url), "utf8").then(JSON.parse);

const artworksData = await read("artworks.json");
const artistsData = await read("artists.json");
const storiesData = await read("stories.json");
const registryData = await read("certificate-registry.json");
const siteData = await read("site.json");
const enquiriesData = await read("enquiries.json");

const AVAILABILITY = new Set(["enquire", "available", "placed", "sold", "unavailable"]);
const STATUS = new Set(["placeholder", "draft", "approved"]);
const BLOCK_KINDS = new Set(["p", "h2", "note", "ul", "link"]);

test("artwork records are complete and unique", () => {
  const ids = new Set();
  const slugs = new Set();

  for (const artwork of artworksData.artworks) {
    assert.ok(artwork.id && typeof artwork.id === "string", `missing id on ${artwork.slug}`);
    assert.ok(artwork.slug && /^[a-z0-9-]+$/.test(artwork.slug), `bad slug: ${artwork.slug}`);
    assert.equal(ids.has(artwork.id), false, `duplicate id: ${artwork.id}`);
    assert.equal(slugs.has(artwork.slug), false, `duplicate slug: ${artwork.slug}`);
    ids.add(artwork.id);
    slugs.add(artwork.slug);

    assert.ok(artwork.title, `missing title on ${artwork.slug}`);
    assert.ok(artwork.artist, `missing artist on ${artwork.slug}`);
    assert.ok(AVAILABILITY.has(artwork.availability), `bad availability on ${artwork.slug}`);
    assert.ok(STATUS.has(artwork.contentStatus), `bad contentStatus on ${artwork.slug}`);
    assert.ok(artwork.image?.src?.startsWith("/"), `image path must be absolute: ${artwork.slug}`);
    assert.ok(artwork.image.width > 0 && artwork.image.height > 0, `bad image size: ${artwork.slug}`);
    assert.ok(artwork.image.alt.length > 15, `image alt text too short: ${artwork.slug}`);
    assert.ok(artwork.image.rights, `missing image rights note: ${artwork.slug}`);
    assert.ok(artwork.rights, `missing rights statement: ${artwork.slug}`);
  }
});

test("artwork fields follow the controlled vocabulary of the plan", () => {
  for (const artwork of artworksData.artworks) {
    if (artwork.year) assert.match(artwork.year, /^\d{4}$/, `year must be a plain year: ${artwork.slug}`);
    if (artwork.id.startsWith("BH-")) {
      assert.equal(artwork.contentStatus, "approved", `${artwork.id} must be approved before publication`);
    }
  }
});

test("artist records are unique and consent-flagged", () => {
  const slugs = new Set();
  for (const artist of artistsData.artists) {
    assert.equal(slugs.has(artist.slug), false, `duplicate artist slug: ${artist.slug}`);
    slugs.add(artist.slug);
    assert.ok(artist.name && artist.bio, `missing name or bio: ${artist.slug}`);
    assert.ok(STATUS.has(artist.contentStatus), `bad contentStatus: ${artist.slug}`);
    assert.ok(artist.representation.length > 20, `representation note required: ${artist.slug}`);
    assert.ok(artist.image.alt.length > 15, `image alt text too short: ${artist.slug}`);
  }
});

test("stories are structurally valid and cite their sources", () => {
  const slugs = new Set();
  for (const story of storiesData.stories) {
    assert.equal(slugs.has(story.slug), false, `duplicate story slug: ${story.slug}`);
    slugs.add(story.slug);
    assert.ok(story.title && story.standfirst, `missing title or standfirst: ${story.slug}`);
    assert.match(story.date, /^\d{4}-\d{2}-\d{2}$/, `bad date: ${story.slug}`);
    assert.ok(STATUS.has(story.contentStatus), `bad contentStatus: ${story.slug}`);
    assert.ok(story.blocks.length > 0, `empty story: ${story.slug}`);

    for (const block of story.blocks) {
      assert.ok(BLOCK_KINDS.has(block.kind), `bad block kind "${block.kind}" in ${story.slug}`);
      if (block.kind === "ul") assert.ok(block.items.length > 0, `empty list in ${story.slug}`);
      if (block.kind === "link") assert.ok(block.href.startsWith("/"), `internal link required in ${story.slug}`);
    }

    for (const source of story.sources) {
      assert.ok(source.url.startsWith("https://"), `source must be a secure URL in ${story.slug}`);
      assert.ok(source.label.length > 10, `source label too short in ${story.slug}`);
    }
  }
});

test("every story is linked to artworks that exist", () => {
  const known = new Set(artworksData.artworks.map((a) => a.slug));
  for (const story of storiesData.stories) {
    for (const slug of story.relatedArtworks) {
      assert.ok(known.has(slug), `story ${story.slug} references unknown artwork ${slug}`);
    }
  }
});

test("certificate register exposes only public verification fields", () => {
  const allowed = new Set([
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
  const forbidden = /(name|email|address|phone|payment|buyer|customer|price|ip)/i;

  for (const record of registryData.records) {
    for (const key of Object.keys(record)) {
      assert.ok(allowed.has(key), `unexpected registry field: ${key}`);
      assert.equal(forbidden.test(key), false, `private field in registry: ${key}`);
    }
    assert.ok(record.certificateId, "certificateId is required");
    assert.ok(record.artworkId, "artworkId is required");
    assert.ok(record.artworkTitle, "artworkTitle is required");
    assert.equal(Object.values(record).some((v) => typeof v === "string" && /@/.test(v)), false, "no emails in registry");
  }
});

test("certificate IDs are unique", () => {
  const seen = new Set();
  for (const record of registryData.records) {
    assert.equal(seen.has(record.certificateId), false, `duplicate certificate ID: ${record.certificateId}`);
    seen.add(record.certificateId);
  }
});

test("site identity values are present and well formed", () => {
  assert.ok(siteData.name.includes("É"), "brand name must preserve the accent");
  assert.match(siteData.url, /^https:\/\//, "canonical url must be https");
  assert.match(siteData.email, /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i, "contact email must be an address");
  assert.ok(siteData.tagline.length > 10, "tagline missing");
});

test("enquiry pathways are complete for a static host", () => {
  const ids = new Set();
  for (const pathway of enquiriesData.pathways) {
    assert.equal(ids.has(pathway.id), false, `duplicate pathway: ${pathway.id}`);
    ids.add(pathway.id);
    assert.ok(pathway.cta.length > 5, `CTA must be descriptive: ${pathway.id}`);
    assert.notEqual(pathway.cta.toLowerCase(), "submit", "no generic Submit labels");
    assert.ok(pathway.subject && pathway.body, `missing mailto content: ${pathway.id}`);
    assert.ok(pathway.requestInfo.length > 0, `no information requested: ${pathway.id}`);
  }
});

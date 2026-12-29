import assert from "node:assert/strict";
import { readFileSync, statSync, readdirSync, existsSync } from "node:fs";
import { test } from "node:test";
import { createHash } from "node:crypto";

const domain = "https://ritikgupta8.in";
const pages = ["/", "/work/", "/about/", "/photography/", "/contact/"];
const read = (file) => readFileSync("dist" + file, "utf8");

test("every page has a static entry and page-specific sharing metadata", () => {
  const sitemap = read("/sitemap.xml");
  const titles = new Set();
  const descriptions = new Set();
  for (const path of pages) {
    const html = read(path + "index.html");
    const url = domain + path;
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert.ok(title?.includes("Ritik Gupta"), path);
    assert.ok(description, path);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes(`rel="canonical" href="${url}"`));
    assert.ok(html.includes(`property="og:url" content="${url}"`));
    assert.ok(html.includes(`property="og:title" content="${title}"`));
    assert.ok(html.includes(`property="og:description" content="${description}"`));
    assert.ok(html.includes(`property="og:image" content="${domain}/social.jpg"`));
    assert.ok(sitemap.includes(`<loc>${url}</loc>`));
    for (const [, file] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
      assert.ok(statSync("dist" + file).size > 0, file);
    }
  }
  assert.equal(titles.size, pages.length);
  assert.equal(descriptions.size, pages.length);
  assert.ok(read("/robots.txt").includes(domain + "/sitemap.xml"));
  assert.equal(read("/CNAME").trim(), new URL(domain).hostname);
});

test("résumé and portfolio media ship with the site", () => {
  assert.deepEqual(readFileSync("dist/resume.pdf"), readFileSync("public/resume.pdf"));
  assert.equal(readFileSync("dist/resume.pdf").subarray(0, 4).toString(), "%PDF");
  for (const file of ["social.jpg", "cosmos.mp3"]) {
    assert.ok(statSync("dist/" + file).size > 0, file);
  }
  for (const name of ["krisisar", "chaupal-night", "orbitkeeper", "quiz-master", "parking"]) {
    for (const suffix of ["", "-small"]) {
      const data = readFileSync("dist/work/" + name + suffix + ".webp");
      assert.equal(data.subarray(8, 12).toString(), "WEBP");
    }
  }
});

const certificates = [
  "ai-for-bharat",
  "gen-ai-academy",
  "gen-ai-cohort-3",
  "gen-ai-hackathon",
  "solution-challenge",
];

test("the public credential documents and recognition images are available", () => {
  for (const name of certificates) {
    const file = readFileSync("dist/credentials/" + name + ".pdf");
    assert.equal(file.subarray(0, 4).toString(), "%PDF", name);
  }
  const images = ["featured-builder", "featured-builder-small", "ai-agents", "best-of-next"];
  for (const file of images.map((name) => "credentials/" + name)) {
    assert.equal(
      readFileSync("dist/" + file + ".webp")
        .subarray(8, 12)
        .toString(),
      "WEBP",
      file,
    );
  }
});

test("About and Work metadata reflect the revised education and project stories", () => {
  const about = read("/about/index.html");
  assert.match(about, /mathematics and computer science/i);
  assert.doesNotMatch(about, /physics|economics/i);
  const work = read("/work/index.html");
  assert.match(work, /2026 hackathon/);
  assert.match(work, /KrisiSar AI/);
});

test("retired assets are absent from the publish directory", () => {
  for (const file of [
    "credentials/jyesta-internship.pdf",
    "credentials/jyesta-training.pdf",
    "credentials/nestle-resilience.webp",
    "work/echosync.webp",
    "work/echosync-small.webp",
    "work/meet-the-builders.webp",
  ])
    assert.ok(!existsSync("dist/" + file), file);
});

test("the release contains only the intended PDFs and no duplicate media", () => {
  const documents = [];
  const seen = new Map();
  for (const file of readdirSync("dist", { recursive: true })) {
    if (!/\.(?:pdf|webp|png|jpe?g|svg|mp3)$/i.test(file)) continue;
    if (/\.pdf$/i.test(file)) documents.push(file.replaceAll("\\", "/"));
    const hash = createHash("sha256").update(readFileSync("dist/" + file)).digest("hex");
    assert.ok(!seen.has(hash), file + " duplicates " + seen.get(hash));
    seen.set(hash, file);
  }
  const expected = certificates.map((name) => "credentials/" + name + ".pdf");
  assert.deepEqual(documents.sort(), [...expected, "resume.pdf"].sort());
});

test("journal exports are responsive WebP files without embedded camera metadata", () => {
  const files = readdirSync("dist/photos");
  const stems = new Set();
  for (const file of files) {
    assert.match(file, /-\d+\.webp$/);
    const stem = file.replace(/-\d+\.webp$/, "");
    assert.ok(!["kanpur-sky", "red-path", "nine-seconds"].includes(stem), file);
    stems.add(stem);
    const data = readFileSync("dist/photos/" + file);
    assert.equal(data.subarray(8, 12).toString(), "WEBP", file);
    assert.ok(!data.includes(Buffer.from("Exif\0\0")), file);
  }
  assert.equal(stems.size, 14);
  for (const name of [
    "snow-ridge",
    "hibiscus-beetle",
    "white-blossom",
    "golden-cluster",
    "river-at-dusk",
  ]) {
    assert.ok(stems.has(name), name);
  }
});

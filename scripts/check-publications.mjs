// Run from the website root, either against --dist dist or --url https://furong-huang.com.
import assert from "node:assert/strict";
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { isAbsolute, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
const require = createRequire(import.meta.url);
for (const name of ["YAML_MODULE", "PLAYWRIGHT_MODULE"]) {
  assert(!process.env[name] || isAbsolute(process.env[name]), "Use absolute " + name);
}
const { parse } = require(process.env.YAML_MODULE || "yaml");

const { values: options } = parseArgs({
  options: { dist: { type: "string" }, url: { type: "string" }, ids: { type: "string" }, screenshot: { type: "string" } }
});
assert(Boolean(options.url) !== Boolean(options.dist), "Supply exactly one of --dist or --url");
const base = options.url ? new URL(options.url).origin : "http://localhost";
if (options.url) assert.equal(base, "https://furong-huang.com", "Expected the public CV domain");
const read = name => readFileSync(new URL("../src/data/" + name, import.meta.url), "utf8");
const { works, stats } = JSON.parse(read("publications.json"));
const appearances = works.flatMap(w => w.appearances);
const metrics = [works.length, appearances.length, ...["conference", "workshop", "journal", "preprint"]
  .map(category => appearances.filter(a => a.category === category).length)];
assert(works.length && works.length === stats.normalized_works && appearances.length === stats.cv_appearances,
  "Inconsistent publication statistics");
const byID = new Map(works.map(w => [w.id, w]));
assert.equal(byID.size, works.length, "Duplicate publication ID");
const ids = options.ids ? JSON.parse(readFileSync(options.ids, "utf8")) : [];
assert(Array.isArray(ids) && ids.every(id => byID.has(id)), "Expected an array of known publication IDs");
const overrides = new Map(parse(read("research.yaml")).publication_overrides.map(p => [p.title, p]));
const thumbnails = JSON.parse(read("publication-thumbnails.generated.json"));

function checkCard(work, card) {
  const { title, authors, category, year, identifiers } = work;
  const extra = overrides.get(title);
  const venueName = a => a.venue.trim().replace(/^,\s*/, "");
  const venue = venueName(work);
  const primary = venue === String(year) ? "" : venue;
  const additional = new Set(work.appearances.filter(a => a.category !== "preprint").map(venueName));
  additional.delete(venue);
  additional.delete("");
  const type = category === "journal" ? "article" : ["conference", "workshop"].includes(category) ? "inproceedings" : "misc";
  const field = { article: "journal", inproceedings: "booktitle", misc: "howpublished" }[type];
  const links = new Map([...(work.links || []), ...(extra?.social_links || [])]
    .map(l => [l.url.trim().replace(/["']+$/, ""), l.label]).filter(([url]) => /^https?:\/\//.test(url)));
  const urls = [...links.keys()].filter((url, i) => i < 6 || links.get(url) === "Figure credits");
  const context = "Publication " + work.id;
  assert(card && card.image && card.image === (extra?.thumbnail || thumbnails[title]), context + " thumbnail");
  assert.equal(card.authors, authors.join(", "), context + " authors");
  assert.deepEqual(card.meta, [category, String(year || "Forthcoming")], context + " category/year");
  assert.equal(card.category, category, context + " category filter");
  assert.equal(card.year, String(year || ""), context + " year filter");
  assert.deepEqual(card.venues, [...(primary ? [primary] : []), ...Array.from(additional, v => "Also: " + v)], context + " venues");
  assert.deepEqual(card.links, urls, context + " links");
  for (const a of [work, ...work.appearances]) {
    assert([a.title, a.venue].every(v => card.search.includes(v.toLowerCase())), context + " search index");
  }
  const url = identifiers.doi ? "https://doi.org/" + identifiers.doi :
    urls.find(u => /arxiv\.org|openreview\.net/i.test(u)) || urls[0];
  const expected = { title, author: authors.join(" and "), [field]: primary, year, doi: identifiers.doi,
    eprint: identifiers.arxiv, archivePrefix: identifiers.arxiv && "arXiv", url };
  const lines = Object.entries(expected).filter(([, value]) => value)
    .map(([key, value]) => "  " + key + " = {" + String(value).replace(/\\/g, "").replace(/[&%#]/g, "\\$&") + "},");
  const [heading, ...fields] = card.bib.split("\n");
  assert(heading.startsWith("@" + type + "{") && heading.endsWith(","), context + " BibTeX type");
  assert.deepEqual(fields, [...lines, "}"], context + " BibTeX fields");
}

// Intercept every local request, including lazy thumbnails. Never fall through to the network.
async function localPage(page, dir) {
  const root = realpathSync(dir);
  await page.context().route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== base) return route.abort();
    try {
      const path = decodeURIComponent(url.pathname);
      const file = realpathSync(resolve(root, "." + path + (path.endsWith("/") ? "index.html" : "")));
      if (file.startsWith(root + sep)) return route.fulfill({ path: file });
    } catch { /* Missing or malformed path */ }
    return route.fulfill({ status: 404 });
  });
}

async function verify(page) {
  if (options.dist) await localPage(page, options.dist);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(15000);
  async function visit(path) {
    const response = await page.goto(base + path, { waitUntil: "domcontentloaded" });
    assert(response?.ok() && page.url() === base + path, "Cannot load " + path);
  }
  await visit("/cv/");
  for (const selector of ["main a.button[href$='.pdf']", "main iframe.pdf-frame"]) {
    assert.equal(await page.locator(selector).evaluate(el => el.src || el.href), base + "/Furong_Huang_CV.pdf");
  }
  await visit("/publications/");
  await page.waitForFunction(() => document.querySelector("#publication-count")?.textContent.includes(" of ") ||
    document.querySelectorAll("[data-paper]").length <= 30);
  assert.deepEqual(await page.locator(".publication-metrics strong").allTextContents(), metrics.map(String));
  const cards = await page.locator("[data-paper]").evaluateAll(elements => elements.map(el => {
    const texts = selector => [...el.querySelectorAll(selector)].map(node => node.textContent);
    return {
      ...el.dataset, title: texts("h3")[0], authors: texts(".paper-authors")[0], venues: texts(".paper-venue"),
      meta: texts(".paper-meta span").slice(1), bib: texts("pre code")[0],
      links: [...el.querySelectorAll(".paper-links a")].map(a => a.getAttribute("href")),
      image: el.querySelector("img")?.getAttribute("src")
    };
  }));
  const byTitle = new Map(cards.map(card => [card.title, card]));
  assert(cards.length === works.length && byTitle.size === works.length, "Missing or duplicate cards");
  for (const work of works) checkCard(work, byTitle.get(work.title));
  await page.locator("[data-paper] img").evaluateAll(images => images.forEach(img => img.loading = "eager"));
  await page.waitForFunction(() => [...document.querySelectorAll("[data-paper] img")].every(img => img.complete),
    null, { timeout: 90000 });
  assert.equal(await page.locator("[data-paper] img").evaluateAll(images => images.filter(im => im.naturalWidth).length),
    works.length, "Broken thumbnail");

  const controls = name => page.locator("#publication-" + name);
  const visible = page.locator("[data-paper]:visible h3");
  const sample = new Map(works.map(w => [w.category, w.id]));
  const targets = [...new Set([...ids, ...sample.values()])];
  // Exercise each filter independently so a working title query cannot hide a broken dropdown.
  for (const field of ["category", "year", "pillar"]) {
    const value = cards[0][field];
    await controls(field).selectOption(value);
    assert.deepEqual(await visible.allTextContents(), cards.filter(c => c[field] === value).map(c => c.title), field);
    await controls(field).selectOption("");
  }
  for (const id of targets) {
    const work = byID.get(id);
    await controls("search").fill(work.title);
    await controls("category").selectOption(work.category);
    await controls("year").selectOption(String(work.year || ""));
    const matches = cards.filter(c => c.search.includes(work.title.trim().toLowerCase()) &&
      c.category === work.category && c.year === String(work.year || ""));
    assert.deepEqual(await visible.allTextContents(), matches.map(c => c.title), "Search and filters for " + id);
    if (options.screenshot && id === targets[0]) {
      await visible.filter({ hasText: work.title }).first().scrollIntoViewIfNeeded();
      writeFileSync(options.screenshot, await page.screenshot(), { flag: "wx" });
    }
    await controls("category").selectOption("");
    await controls("year").selectOption("");
  }
  assert.deepEqual(errors, [], "Browser errors");
  return { works: works.length, appearances: appearances.length, filtered: targets.length, affected: ids.length };
}

const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1150 }, serviceWorkers: options.dist ? "block" : "allow" });
  console.log(JSON.stringify(await verify(page)));
} finally {
  await browser.close();
}

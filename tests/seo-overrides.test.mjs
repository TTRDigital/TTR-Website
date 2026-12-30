// The SEO fields kept in seo/overrides.json (TTR-5955): which entry a page gets, when its structured data replaces the site's own,
// and which pictures get alt text from the file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { altFor, overrideFor, overrideSchema, overrides, pageKey, pictureKey, schemaByPage } from "../lib/seo-overrides.ts";

const BUSINESS = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "A" };
const GRAPH = { "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", name: "B" }] };
const file = (pages) => ({ version: 1, pages });

test("the file in the repo is one the site can read: page addresses and valid structured data", () => {
  assert.equal(overrides.version, 1);
  assert.equal(typeof overrides.pages, "object");
  for (const [path, entry] of Object.entries(overrides.pages)) {
    assert.match(path, /^\//, path);
    if (entry.jsonLd) assert.ok(overrideSchema(entry), `${path}: structured data`);
  }
});

test("a page gets its own entry, with or without the slash, and no other page's", () => {
  const f = file({ "/": { title: "Home" }, "/services/": { title: "Services" }, "/services/seo": { title: "SEO" } });
  assert.equal(overrideFor("/", f).title, "Home");
  assert.equal(overrideFor("/services", f).title, "Services");
  assert.equal(overrideFor("/services/", f).title, "Services");
  assert.equal(overrideFor("/services/seo/", f).title, "SEO");
  assert.deepEqual(overrideFor("/services/web-design/", f), {});
  assert.deepEqual(overrideFor("/anything/", file({})), {});
});

test("structured data: one block, a list, and a list with an @graph block", () => {
  for (const v of [BUSINESS, GRAPH, [BUSINESS, { "@type": "BreadcrumbList" }], [BUSINESS, GRAPH]]) assert.deepEqual(overrideSchema({ jsonLd: JSON.stringify(v) }), v);
});

test("structured data that isn't valid is left out, so the page keeps its own", () => {
  for (const bad of ["", "not json", "{}", "[]", "null", "7", '{"name":"no type"}', '[{"@type":"WebPage"},{"name":"x"}]', '{"@graph":[]}', '{"@graph":[{"name":"x"}]}']) {
    assert.equal(overrideSchema({ jsonLd: bad }), null, bad);
  }
  assert.equal(overrideSchema({ title: "Only a title" }), null);
  const f = file({ "/": { jsonLd: JSON.stringify(BUSINESS) }, "/about/": { jsonLd: "not json" }, "/contact/": { title: "T" }, "/services/": { jsonLd: JSON.stringify([GRAPH]) } });
  assert.deepEqual(Object.keys(schemaByPage(f)), ["/", "/services"]);
  assert.deepEqual(schemaByPage(f)["/"], BUSINESS);
});

test("one picture has one key under each of its addresses", () => {
  assert.equal(pictureKey("https://www.ttrdigitalmarketing.com/images/a.jpg"), pictureKey("/images/a.jpg"));
  assert.equal(pictureKey("/_next/image?url=%2Fimages%2Fa.jpg&w=1920&q=85"), "/images/a.jpg");
  const cdn = "https://cdn.sanity.io/images/p/production/abc-800x600.jpg";
  assert.equal(pictureKey(`/_next/image?url=${encodeURIComponent(cdn)}&w=640&q=85`), cdn);
  assert.notEqual(pictureKey("/images/a.jpg"), pictureKey("/images/a-2.jpg"));
});

test("alt text goes only to a picture that has none; its own alt text always stays", () => {
  const f = file({ "/": { alt: { "/images/_opt/reception-1600.webp": "The front desk", "https://www.ttrdigitalmarketing.com/images/b.jpg": "A smile" } } });
  assert.equal(altFor("Its own text", ["/images/reception.jpg", "/images/_opt/reception-1600.webp"], f), "Its own text");
  assert.equal(altFor("", ["/images/reception.jpg", "/images/_opt/reception-1600.webp"], f), "The front desk");
  assert.equal(altFor(undefined, ["/images/b.jpg"], f), "A smile");
  assert.equal(altFor(null, ["/images/c.jpg"], f), "");
  assert.equal(altFor("", ["/images/b.jpg"], file({})), "");
});

test("one address form for every page", () => {
  for (const [a, b] of [["/", "/"], ["", "/"], ["/about", "/about"], ["/about/", "/about"], ["/blog/post/?x=1", "/blog/post"]]) assert.equal(pageKey(a), b, a);
});

test("the layout prints the file's structured data in place of its own block", () => {
  assert.match(readFileSync(new URL("../components/layout/SiteShell.tsx", import.meta.url), "utf8"), /<SiteJsonLd data=/);
  assert.match(readFileSync(new URL("../lib/sanity/image.ts", import.meta.url), "utf8"), /altFor\(/);
});

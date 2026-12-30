// TTR OS page additions on the site's own pages (lib/page-addition.ts, TTR-6092).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ADDITION_QUERY, additionPaths, applyBanner, cleanAddition, findLoose, normPath } from "../lib/page-addition.ts";

const p = (text) => [{ _type: "block", _key: text.slice(0, 5), style: "normal", markDefs: [], children: [{ _type: "span", _key: "s", text, marks: [] }] }];
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const HEADING = "SEO that puts you in front of local customers ready to call.";
const INTRO = "We help local businesses rank. Then we turn visits into calls.";

test("Ben's guard: only a published addition reaches the live page; a draft is read only in a signed preview", () => {
  // visitors read the published perspective; drafts only with the read token while Draft Mode (a signed TTR OS preview link) is on
  const fetchSrc = read("lib/sanity/fetch.ts");
  assert.match(fetchSrc, /const drafts = !!token && \(await draftsOn\(\)\);/);
  assert.match(fetchSrc, /perspective: drafts \? "drafts" : "published"/);
  // the addition query leaves drafts out on top of that, and the pages read it through that query
  assert.match(ADDITION_QUERY, /^\*\[_type == "pageAddition" && !\(_id in path\("drafts\.\*\*"\)\) && path in \$paths\]/);
  assert.match(read("lib/cms-pages.ts"), /cleanAddition\(await sanityFetch<unknown>\(ADDITION_QUERY/);
  assert.match(read("app/(site)/services/[slug]/page.tsx"), /getPageAddition\(`\/services\/\$\{slug\}`\)/);
  assert.match(read("app/(site)/page.tsx"), /getPageAddition\("\/"\)/);
  // a draft document handed over by mistake changes nothing; the same words published do
  const doc = { _id: "drafts.add-1", path: "/services/seo", h1: "Draft H1", leadSentence: "Draft sentence.", sections: [{ heading: "More", body: p("Words.") }] };
  assert.equal(cleanAddition(doc), null);
  assert.equal(cleanAddition({ ...doc, _id: "add-1" })?.h1, "Draft H1");
});

test("Ben's guard: the H1 from Sanity is visible words under the same gate", () => {
  // no published addition: the H1 and the opening words are the page's own (its Sanity heading and intro)
  for (const none of [null, undefined, { _id: "drafts.x", path: "/services/seo", h1: "Draft H1" }, { _id: "e", path: "/services/seo", h1: " ", sections: [{ heading: "No words" }] }]) {
    assert.deepEqual(applyBanner(HEADING, INTRO, cleanAddition(none)), { heading: HEADING, opening: INTRO });
  }
  // a published addition with an H1: that H1 is shown
  assert.equal(applyBanner(HEADING, INTRO, cleanAddition({ _id: "a", path: "/services/seo", h1: "Approved H1" })).heading, "Approved H1");
});

test("the opening words: one sentence changes, or a new one goes in front; a stale 'from' changes nothing", () => {
  const a = (x) => cleanAddition({ _id: "a", path: "/services/seo", ...x });
  assert.equal(applyBanner(HEADING, INTRO, a({ firstSentence: { from: "We help local businesses rank.", to: "We help local businesses get found." } })).opening, "We help local businesses get found. Then we turn visits into calls.");
  assert.equal(applyBanner(HEADING, INTRO, a({ firstSentence: { from: "Not on this page.", to: "x" } })).opening, INTRO);
  assert.equal(applyBanner(HEADING, INTRO, a({ leadSentence: "Local SEO in Miami and beyond." })).opening, `Local SEO in Miami and beyond. ${INTRO}`);
  assert.equal(applyBanner(HEADING, INTRO, a({ firstSentence: { from: "x", to: " " } })).opening, INTRO, "a change needs both sides");
});

test("the sentence read off the live page matches loosely: spaces, curly quotes and entities, never other words", () => {
  assert.ok(findLoose("It\u2019s  done. More.", "It's done."));
  assert.ok(findLoose("Tom &amp; Jerry rank.", "Tom & Jerry rank."));
  assert.ok(findLoose(INTRO, "We help\u00a0local businesses rank."));
  assert.equal(findLoose(INTRO, "We help local shops rank."), null);
});

test("sections: only ones with a heading and words or bullets; addresses with or without the end slash", () => {
  const a = cleanAddition({ _id: "a", path: "services/seo/", sections: [{ _key: "k1", heading: "Why local SEO", body: p("Because calls.") }, { heading: "", body: p("No heading") }, { heading: "Empty", body: [] }, { heading: "Steps", bullets: ["One", " "] }] });
  assert.equal(a.path, "/services/seo/");
  assert.deepEqual(a.sections.map((s) => s.heading), ["Why local SEO", "Steps"]);
  assert.deepEqual(a.sections[1].bullets, ["One"]);
  assert.deepEqual(additionPaths("/services/seo"), ["/services/seo/", "/services/seo"]);
  assert.deepEqual(additionPaths(""), ["/"]);
  assert.equal(normPath("/"), "/");
  assert.equal(cleanAddition({ _id: "a", path: "/" }), null, "an addition with nothing in it is none");
});

test("added sections render before the questions on both pages, in the site's own layout", () => {
  for (const f of ["app/(site)/services/[slug]/page.tsx", "app/(site)/page.tsx"]) {
    const src = read(f);
    assert.ok(src.indexOf("<AddedSections") > 0 && src.indexOf("<AddedSections") < src.indexOf("<FaqSection"), f);
  }
  assert.match(read("components/sections/AddedSections.tsx"), /if \(!sections\.length\) return null;/);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { GA_ID, GA4_DELAY_MS, firstPhoneTap, ga4Snippet, leadDelivered } from "../lib/analytics.ts";

test("GA4 is on by default with TTR's web stream", () => {
  assert.equal(GA_ID, process.env.NEXT_PUBLIC_GA_ID && process.env.NEXT_PUBLIC_GA_ID !== "off" ? process.env.NEXT_PUBLIC_GA_ID : process.env.NEXT_PUBLIC_GA_ID === "off" ? "" : "G-JS4V4Q39JV");
});

test("phone_call_click: a normal link never counts, the first phone tap counts once", () => {
  assert.equal(firstPhoneTap("/services/"), false);
  assert.equal(firstPhoneTap("mailto:hello@example.com"), false);
  assert.equal(firstPhoneTap("tel:+15555550100"), true);
  assert.equal(firstPhoneTap("tel:+15555550100"), false);
});

test("generate_lead: only a delivered lead counts", () => {
  assert.equal(leadDelivered({ ok: true, delivered: true }), true);
  assert.equal(leadDelivered({ ok: true }), false); // spam trap
  assert.equal(leadDelivered({ ok: true, delivered: false }), false); // inbox not set up
  assert.equal(leadDelivered({ ok: false, error: "We could not send your request." }), false);
  assert.equal(leadDelivered(null), false);
});

test("GA4 snippet: the id is in the HTML, the page view is queued at once, gtag.js loads on interaction or after load", () => {
  const js = ga4Snippet("G-JS4V4Q39JV");
  assert.match(js, /gtag\("config","G-JS4V4Q39JV"\)/);
  assert.match(js, /https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=G-JS4V4Q39JV/);
  assert.match(js, /addEventListener\("load",later,\{once:true\}\)/);
  assert.match(js, new RegExp(`setTimeout\\(go,${GA4_DELAY_MS}\\)`));
  for (const e of ["pointerdown", "keydown", "touchstart", "scroll"]) assert.ok(js.includes(`"${e}"`));
  assert.match(js, /if\(window\.__ttrGa4\)return/); // runs once per page load
});

test("GA4 snippet: nothing for an empty or malformed id", () => {
  assert.equal(ga4Snippet(""), "");
  assert.equal(ga4Snippet("off"), "");
  assert.equal(ga4Snippet('G-1"};alert(1)//'), "");
});

test("GA4 snippet runs: one page view queued, gtag.js added once, on the first interaction", () => {
  const listeners = {};
  const added = [];
  const window = {};
  const sandbox = {
    window,
    document: { readyState: "loading", createElement: () => ({}), head: { appendChild: (s) => added.push(s) } },
    addEventListener: (e, f) => ((listeners[e] ??= []).push(f)),
    removeEventListener: (e, f) => (listeners[e] = (listeners[e] || []).filter((g) => g !== f)),
    setTimeout: () => {},
  };
  window.dataLayer = undefined;
  const run = new Function(...Object.keys(sandbox), "with(window){" + ga4Snippet("G-JS4V4Q39JV") + "}");
  run(...Object.values(sandbox));
  run(...Object.values(sandbox)); // rendered twice: still one setup
  assert.deepEqual(window.dataLayer.map((a) => Array.from(a)[0]), ["js", "config"]);
  assert.equal(added.length, 0);
  listeners.scroll[0]();
  listeners.pointerdown?.[0]?.();
  assert.equal(added.length, 1);
  assert.equal(added[0].src, "https://www.googletagmanager.com/gtag/js?id=G-JS4V4Q39JV");
});

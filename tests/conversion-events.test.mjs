import { test } from "node:test";
import assert from "node:assert/strict";
import { GA_ID, firstPhoneTap, leadDelivered } from "../lib/analytics.ts";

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

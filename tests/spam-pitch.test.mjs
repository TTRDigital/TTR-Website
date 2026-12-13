// Kia, Dec 8: cold sales pitches through the contact form. The real pitch that reached Kia is dropped; real leads are not.
import { test } from "node:test";
import assert from "node:assert/strict";
import { coldPitch } from "../lib/spam-pitch.ts";

const KEELAN = "I'm sending you a private message through your website because I offer something very specific and I know I can help. First off, I'm Keelan with VAs 4 Hire, we essentially give you a trained Virtual Assistant who operates our custom AI system for you. We automate and maintain EVERY aspect of Contact TTR Digital Marketing combining our AI system and giving you a human VA at a fraction of the cost. I'd love to show you how please let me know if we can connect this week. Thanks, Keelan";

test("the pitch that reached Kia is dropped", () => {
  const v = coldPitch({ message: KEELAN, business: "VAs 4 Hire" });
  assert.equal(v.drop, true);
  assert.ok(v.reasons.length >= 3, v.reasons.join(", "));
});
test("real leads are delivered, with no tag", () => {
  for (const message of [
    "We are a dental office in Miami and want more new patients from Google. Please call me this week at (305) 555-0100.",
    "Looking for SEO and Google Ads help for my roofing company. We have a website but it does not rank. Can you tell me what it costs?",
    "Our ads agency dropped us. Can your team help with Meta ads for a med spa? Our budget is 3000 a month.",
    "",
  ]) {
    const v = coldPitch({ message, business: "Smith Roofing" });
    assert.equal(v.drop, false, message);
    assert.equal(v.suspect, false, `${message} -> ${v.reasons.join(", ")}`);
  }
});
test("one weaker phrase is delivered but tagged; two together are dropped", () => {
  const one = coldPitch({ message: "I came across your website and want a quote for a new site for my law firm. Call (786) 555-0199." });
  assert.deepEqual([one.drop, one.suspect], [false, true]);
  const two = coldPitch({ message: "Quick question, I came across your website. Our team can help you rank on the first page of Google." });
  assert.equal(two.drop, true);
});
test("common seller openers are dropped", () => {
  for (const message of ["We offer guest post placement on high authority sites for your business.", "Hi, we provide link building services for your clients at a fraction of the cost.", "I can send you a free SEO audit for your website this week."])
    assert.equal(coldPitch({ message }).drop, true, message);
});

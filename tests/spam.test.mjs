import test from "node:test";
import assert from "node:assert/strict";
import { pitchVerdict } from "../lib/spam.ts";

test("the seller pitch from Dec 17 is screened", () => {
  const message = "Hi TTR team, I saw you pair GoHighLevel with AI agents for dental practices. I'm a developer doing white-label GHL builds and integrations for agencies. Live dental demo: https://offstagebuild.com/demo/dental?ref=ttr If you ever need extra hands on builds, I'd be glad to start with one small paid test. Bogdan";
  assert.equal(pitchVerdict({ name: "Bogdan Lipatov", message }).spam, true);
});

test("a customer asking for help is not screened", () => {
  for (const message of [
    "I own a dental practice in Miami and want more new patients. Can you help with SEO and a new website?",
    "We need web design and Google Ads for our roofing company. Please call me after 3.",
    "Looking for a quote on a link to my existing site fix and a better logo",
    "",
  ]) assert.equal(pitchVerdict({ name: "Pat Smith", message }).spam, false, message);
});

test("many links and links in the name are screened", () => {
  assert.equal(pitchVerdict({ message: "see http://a.com http://b.com http://c.com" }).spam, true);
  assert.equal(pitchVerdict({ name: "http://spam.example", message: "hello" }).spam, true);
});

test("a single seller phrase with no link is let through", () => {
  assert.equal(pitchVerdict({ message: "We need a quick chat about our budget." }).spam, false);
});

test("review-selling pitches with a WhatsApp link are screened", () => {
  const message = "We are members of the GMB expert team. We can post reviews from local guides account. Our reviews never remove 100% guarantee, you only pay after complete remove. Add my WhatsApp: WhatsApp Number: +17864299301 WhatsApp link: wa.me/message/DBGX5LDPYS46M1";
  assert.equal(pitchVerdict({ name: "Karen Johanna", message }).spam, true);
  assert.equal(pitchVerdict({ message: "Can you help us get more Google reviews? https://mysite.com" }).spam, false);
});

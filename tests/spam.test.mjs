import test from "node:test";
import assert from "node:assert/strict";
import { linkInName, pitchVerdict } from "../lib/spam.ts";

test("the seller pitch from Dec 17 is marked", () => {
  const message = "Hi TTR team, I saw you pair GoHighLevel with AI agents for dental practices. I'm a developer doing white-label GHL builds and integrations for agencies. Live dental demo: https://offstagebuild.com/demo/dental?ref=ttr If you ever need extra hands on builds, I'd be glad to start with one small paid test. Bogdan";
  assert.equal(pitchVerdict(message) !== "", true);
});

test("a customer asking for help is not marked", () => {
  for (const message of [
    "I own a dental practice in Miami and want more new patients. Can you help with SEO and a new website?",
    "We need web design and Google Ads for our roofing company. Please call me after 3.",
    "Looking for a quote on a link to my existing site fix and a better logo",
    "",
  ]) assert.equal(pitchVerdict(message), "", message);
});

test("many links are marked, and a link as the name is seen", () => {
  assert.equal(pitchVerdict("see http://a.com http://b.com http://c.com") !== "", true);
  assert.equal(linkInName("http://spam.example"), true);
});

test("a single seller phrase with no link is not marked", () => {
  assert.equal(pitchVerdict("We need a quick chat about our budget."), "");
});

test("review-selling pitches with a WhatsApp link are marked", () => {
  const message = "We are members of the GMB expert team. We can post reviews from local guides account. Our reviews never remove 100% guarantee, you only pay after complete remove. Add my WhatsApp: WhatsApp Number: +17864299301 WhatsApp link: wa.me/message/DBGX5LDPYS46M1";
  assert.equal(pitchVerdict(message) !== "", true);
  assert.equal(pitchVerdict("Can you help us get more Google reviews? https://mysite.com"), "");
});

test("someone who asks for the free audit that the site offers is not marked", () => {
  for (const message of [
    "I'd like your free audit for https://www.riverstonespa.example",
    "We are a dental office in Miami. Could we get the free audit of my site? www.brightsmile.example",
    "Please do the free website audit you offer. We want to be on the first page of Google.",
  ]) assert.equal(pitchVerdict(message), "", message);
});

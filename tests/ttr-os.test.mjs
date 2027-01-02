// TTR-4581: every lead goes to TTR OS, signed, with no GoHighLevel copy. The body carries the site key, the page, the visit's source and the
// fields; the signature is the HMAC-SHA256 of the exact body; a missing secret means nothing is sent; only 200 with ok=true counts as kept.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { ttrOsSettings, ttrOsBody, ttrOsSignature, sendToTtrOs, SITE_KEY, TTR_OS_URL } from "../lib/ttr-os.ts";

const lead = { form: "Website form", name: "TTR TEST Form", email: "admin@ttrdigitalmarketing.com", phone: "(786) 555-0199", message: "[TEST] hello",
  fields: { Business: "Test Co", Service: "SEO", "SMS consent (service)": "yes" }, page: "https://www.ttrdigitalmarketing.com/contact/?utm_source=google",
  referrer: "https://www.google.com/", landing: "https://www.ttrdigitalmarketing.com/?gclid=abc", test: true, ip: "203.0.113.9" };

test("settings: the tracker's public key by default, nothing without the form secret", () => {
  assert.deepEqual(ttrOsSettings({}).settings, null);
  assert.deepEqual(ttrOsSettings({}).missing, ["TTR_FORM_SECRET"]);
  const s = ttrOsSettings({ TTR_FORM_SECRET: ' "s3cret" ' }).settings;
  assert.deepEqual(s, { url: TTR_OS_URL, key: SITE_KEY, secret: "s3cret" });
  assert.equal(ttrOsSettings({ TTR_FORM_SECRET: "x", TTR_SITE_KEY: "other" }).settings.key, "other");
  const tracker = readFileSync(new URL("../components/analytics/TtrTracker.tsx", import.meta.url), "utf8");
  assert.ok(tracker.includes(SITE_KEY), "the same key as the tracker");
});

test("the body: key, path, source, fields, test flag and the campaign codes from the landing page", () => {
  const q = new URLSearchParams(ttrOsBody(lead, SITE_KEY, 1000));
  assert.equal(q.get("k"), SITE_KEY); assert.equal(q.get("p"), "/contact/");
  assert.equal(q.get("r"), "https://www.google.com/"); assert.equal(q.get("u"), "https://www.ttrdigitalmarketing.com/?gclid=abc");
  assert.equal(q.get("f_email"), "admin@ttrdigitalmarketing.com"); assert.equal(q.get("f_business"), "Test Co"); assert.equal(q.get("f_sms_consent_service"), "yes");
  assert.equal(q.get("f_gclid"), "abc"); assert.equal(q.get("f_test"), "1"); assert.equal(q.get("ttr_ts"), "1000"); assert.equal(q.get("ttr_ip"), "203.0.113.9");
});

test("sendToTtrOs signs the exact body and counts only 200 with ok=true; never a GoHighLevel call", async () => {
  const calls = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return new Response(JSON.stringify({ ok: true, outcome: "lead" }), { status: 200 }); };
  try {
    const kept = await sendToTtrOs(lead, { url: TTR_OS_URL, key: SITE_KEY, secret: "s3cret" });
    assert.equal(kept.outcome, "lead");
    assert.equal(calls.length, 1); assert.equal(calls[0].url, `${TTR_OS_URL}/api/site/form`);
    const body = String(calls[0].init.body), sig = calls[0].init.headers["x-ttr-signature"];
    assert.equal(sig, createHmac("sha256", "s3cret").update(body, "utf8").digest("hex")); assert.equal(sig, ttrOsSignature(body, "s3cret"));
    globalThis.fetch = async () => new Response(null, { status: 204 });
    await assert.rejects(sendToTtrOs(lead, { url: TTR_OS_URL, key: SITE_KEY, secret: "s3cret" }), /TTR OS answered 204/);
  } finally { globalThis.fetch = real; }
  assert.ok(!calls.some((c) => /leadconnector|msgsndr|gohighlevel/i.test(c.url)));
});

test("the route has no GoHighLevel left, and the form skips the tracker so a lead is filed once", () => {
  const route = readFileSync(new URL("../app/api/lead/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /lib\/ghl|ghlConfig|ghlWebhookUrl|sendLeadTo|leadconnector|GHL_/);
  assert.match(route, /sendToTtrOs/); assert.match(route, /delivered: true/);
  const form = readFileSync(new URL("../components/forms/LeadForm.tsx", import.meta.url), "utf8");
  assert.match(form, /<form[^>]*data-ttr-skip/);
});

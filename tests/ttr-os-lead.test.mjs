// TTR-4674: the server's signed copy of a lead for TTR OS (lib/ttr-os-lead.ts).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { osFields, readAnswer, sendLeadToTtrOs, signedBody, siteKey, MAX_BODY } from "../lib/ttr-os-lead.ts";

const lead = {
  name: "Test Person", phone: "(555) 555-0100", email: "t@example.com", business: "Acme", website: "", service: "SEO", message: "Hello",
  sms_consent_service: true, sms_consent_marketing: false, page_url: "https://www.ttrdigitalmarketing.com/contact?x=1",
  landing_page: "https://www.ttrdigitalmarketing.com/?utm_source=google", referrer: "https://www.google.com/", utm_source: "google", hp_ttr: "", captcha_token: "tok",
};
const meta = { ip: "5.6.7.8", userAgent: "UA" };
const fake = (answers) => { const seen = []; return { seen, fn: async (url, init) => { seen.push({ url, init }); return answers.shift()(); } }; };

test("the site key is the tracker's, and \"off\" turns the copy off", () => {
  assert.equal(siteKey({}), "IVtje4aMphQnc_SHTXgQdQ");
  assert.equal(siteKey({ NEXT_PUBLIC_TTR_SITE_KEY: "off" }), "");
  assert.equal(siteKey({ NEXT_PUBLIC_TTR_SITE_KEY: " abc " }), "abc");
});

test("the fields use the tracker's names; nothing of the spam checks is sent", () => {
  const f = osFields(lead, "KEY", "suspect: sent in 900 ms");
  assert.equal(f.get("k"), "KEY"); assert.equal(f.get("p"), "/contact"); assert.equal(f.get("u"), lead.landing_page); assert.equal(f.get("r"), lead.referrer);
  assert.equal(f.get("f_email"), "t@example.com"); assert.equal(f.get("f_sms_consent_service"), "yes"); assert.equal(f.get("f_sms_consent_marketing"), null);
  assert.equal(f.get("f_utm_source"), "google"); assert.equal(f.get("f_spam_check"), "suspect: sent in 900 ms");
  assert.equal(f.get("f_hp_ttr"), null); assert.equal(f.get("f_captcha_token"), null); assert.equal(f.get("f_website"), null);
});

test("the signed body adds ttr_bot, ttr_ip and ttr_ts and fits what TTR OS reads", () => {
  const b = new URLSearchParams(signedBody(new URLSearchParams({ k: "K", f_message: "x".repeat(3000) }), "1.2.3.4, 10.0.0.1", 7));
  assert.equal(b.get("ttr_bot"), "unknown"); assert.equal(b.get("ttr_ip"), "1.2.3.4"); assert.equal(b.get("ttr_ts"), "7"); assert.equal(b.get("f_message").length, 2000);
  const big = signedBody(new URLSearchParams(Object.fromEntries([..."abcdefgh"].map((c) => [`f_${c}`, "日".repeat(2000)]))), "", 1);
  assert.ok(big.length <= MAX_BODY - 1000);
});

test("signed: only 200 with ok=true is kept; unsigned: any 2xx", () => {
  assert.equal(readAnswer(200, { ok: true, outcome: "lead" }, true).kept, true);
  assert.equal(readAnswer(204, null, true).kept, false);
  const no = readAnswer(403, { ok: false, outcome: "refused", reason: "bad_signature" }, true);
  assert.equal(no.kept, false); assert.equal(no.retry, false); assert.match(no.why, /403 \(outcome refused, reason bad_signature\)/);
  assert.equal(readAnswer(204, null, false).kept, true);
  assert.equal(readAnswer(503, null, true).retry, true);
});

test("with the secret: signed, and the signature checks out on the exact body", async () => {
  const f = fake([() => Response.json({ ok: true, outcome: "lead" })]);
  await sendLeadToTtrOs(lead, meta, "ok", { TTR_FORM_SECRET: "s3cret" }, f.fn, 123);
  const { url, init } = f.seen[0];
  assert.equal(url, "https://portal.ttrdigitalmarketing.com/api/site/form");
  assert.equal(init.headers["x-ttr-signature"], createHmac("sha256", "s3cret").update(init.body, "utf8").digest("hex"));
  assert.equal(new URLSearchParams(init.body).get("ttr_ts"), "123");
});

test("with the secret: a refusal rejects (not counted), a 5xx is tried once more", async () => {
  await assert.rejects(sendLeadToTtrOs(lead, meta, "ok", { TTR_FORM_SECRET: "s" }, fake([() => Response.json({ ok: false, outcome: "refused", reason: "rate_limit" })]).fn), /reason rate_limit/);
  const f = fake([() => new Response("", { status: 503 }), () => Response.json({ ok: true })]);
  await sendLeadToTtrOs(lead, meta, "ok", { TTR_FORM_SECRET: "s" }, f.fn);
  assert.equal(f.seen.length, 2);
});

test("without the secret: unsigned, and a 204 counts as before", async () => {
  const f = fake([() => new Response(null, { status: 204 })]);
  await sendLeadToTtrOs(lead, meta, "ok", {}, f.fn);
  assert.equal(f.seen[0].init.headers["x-ttr-signature"], undefined);
  assert.equal(new URLSearchParams(f.seen[0].init.body).get("ttr_bot"), null);
});

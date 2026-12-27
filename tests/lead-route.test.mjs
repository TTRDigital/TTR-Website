import test, { afterEach, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// app/api/lead/route.ts is server code for Next: point "@/" at the project folder and leave out the "server-only" guard.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (specifier === "next/server") return next("next/server.js", context);
    if (specifier.startsWith("@/")) return next(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
});
process.env.RECAPTCHA_SECRET_KEY = "test-secret";
process.env.GHL_WEBHOOK_URL = "https://hook.example/x";
delete process.env.GHL_API_KEY;
const { POST } = await import("../app/api/lead/route.ts");

const lead = { name: "Ana Diaz", email: "ana@spa.example", phone: "(305) 555-0142", business: "Spa", service: "SEO", message: "Please call me", elapsed_ms: 40000 };
/** A visitor whose browser could not load Google's check. */
const unchecked = { ...lead, captcha_token: "", captcha_unavailable: true };

let delivered;
let visitor = 0; // each test is a visitor of its own, for the limits
const send = async (body) => {
  const res = await POST(new Request("https://site.example/api/lead", { method: "POST", headers: { "x-forwarded-for": `198.51.100.${visitor}` }, body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
};
beforeEach(() => {
  delivered = [];
  visitor++;
  mock.method(globalThis, "fetch", async (url, init) => {
    if (String(url).includes("siteverify")) return Response.json({ success: init.body.get("response") === "ticked" });
    delivered.push(JSON.parse(init.body));
    return Response.json({});
  });
  for (const level of ["info", "warn", "error"]) mock.method(console, level, () => {});
});
afterEach(() => mock.restoreAll());

test("a ticked send is delivered with nothing against it", async () => {
  assert.equal((await send({ ...lead, captcha_token: "ticked" })).delivered, true);
  assert.equal(delivered[0].spam_check, "ok");
});

test("a send without a tick, or with a rejected one, is refused", async () => {
  assert.equal((await send(lead)).status, 400);
  assert.equal((await send({ ...lead, captcha_token: "" })).status, 400);
  assert.equal((await send({ ...unchecked, captcha_token: "made up" })).status, 403);
  assert.equal(delivered.length, 0);
});

test("a send from a browser that could not load the check is delivered, marked", async () => {
  assert.equal((await send(unchecked)).delivered, true);
  assert.match(delivered[0].spam_check, /^suspect: robot check could not load/);
  assert.ok(delivered[0].tags.includes("suspected-spam"));
  assert.equal(delivered[0].message, "Please call me");
});

test("without the check, a send faster than a person can type is refused openly, and goes through when sent again", async () => {
  for (const elapsed_ms of [900, undefined]) {
    const res = await send({ ...unchecked, elapsed_ms });
    assert.equal(res.status, 400);
    assert.equal(res.code, "captcha"); // the form shows res.error and keeps the words
    assert.match(res.error, /press the button again/);
  }
  assert.equal(delivered.length, 0);
  assert.equal((await send(unchecked)).delivered, true);
});

test("without the check, a visitor can send three times in ten minutes, and still any time with a tick", async () => {
  for (let i = 0; i < 3; i++) assert.equal((await send(unchecked)).status, 200);
  const fourth = await send(unchecked);
  assert.equal(fourth.status, 429);
  assert.equal(fourth.code, "captcha"); // the form shows res.error
  assert.equal((await send({ ...lead, captcha_token: "ticked" })).status, 200);
  assert.equal(delivered.length, 4);
});

test("without the check, bots in the hidden field and plain pitches are still dropped", async () => {
  assert.deepEqual(await send({ ...unchecked, hp_ttr: "bot" }), { status: 200, ok: true });
  assert.deepEqual(await send({ ...unchecked, message: "We are an SEO agency. We can rank your website and increase your traffic. We offer backlinks." }), { status: 200, ok: true });
  assert.equal(delivered.length, 0);
});

test("without the check, nobody is signed up for text messages, and the lead says so", async () => {
  const boxes = { sms_consent_service: true, sms_consent_marketing: true };
  await send({ ...unchecked, ...boxes });
  await send({ ...lead, ...boxes, captcha_token: "ticked" });
  assert.deepEqual(delivered.map((d) => d.sms_consent_service + " " + d.sms_consent_marketing), ["no no", "yes yes"]);
  assert.ok(delivered[0].tags.includes("sms-no-consent"));
  assert.match(delivered[0].spam_check, /text message sign-up was not kept/);
});

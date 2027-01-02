// The whole way of a message through app/api/lead/route.ts, with a stand-in for TTR OS: what a person could have written arrives, marked
// where the site is unsure, and the visitor is thanked only when TTR OS says that it kept it.
import test, { afterEach, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// The route is server code for Next: point "@/" at the project folder and leave out the "server-only" guard.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (specifier === "next/server") return next("next/server.js", context);
    if (specifier.startsWith("@/")) return next(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
});
for (const name of ["RECAPTCHA_SECRET_KEY", "RECAPTCHA_SECRET", "GOOGLE_RECAPTCHA_SECRET_KEY"]) delete process.env[name];
const { POST } = await import("../app/api/lead/route.ts");
const { ttrOsSignature } = await import("../lib/ttr-os.ts");

const SECRET = "made-up-secret";
const LOST = { ok: false, error: "We could not send your request. Please call us instead." };
/** Each send that reached the stand-in, as its fields. */
let arrived;
let answer;
let visitor = 0;
beforeEach(() => {
  arrived = [];
  answer = () => Response.json({ ok: true, outcome: "lead" });
  process.env.TTR_FORM_SECRET = SECRET;
  mock.method(globalThis, "fetch", async (_url, init) => {
    assert.equal(init.headers["x-ttr-signature"], ttrOsSignature(init.body, SECRET));
    arrived.push(Object.fromEntries(new URLSearchParams(init.body)));
    return answer();
  });
  for (const level of ["info", "warn", "error"]) mock.method(console, level, () => {});
});
afterEach(() => mock.restoreAll());

const lead = { name: "Pat Example", phone: "(305) 555-0142", email: "pat@example.com", business: "Example Spa", service: "SEO", elapsed_ms: 60000 };
async function send(fields) {
  const headers = { "x-forwarded-for": `198.51.100.${++visitor}` };
  const res = await POST(new Request("https://site.example/api/lead", { method: "POST", headers, body: JSON.stringify({ ...lead, ...fields }) }));
  return { status: res.status, ...(await res.json()) };
}

test("honest requests arrive whole and without a mark, the free audit too", async () => {
  for (const message of [
    "I'd like your free audit for https://www.riverstonespa.example",
    "We are a dental office in Miami. Could we get the free audit of my site? https://www.brightsmile.example",
    "Please do the free website audit you offer. We want to be on the first page of Google.",
    "We are a law firm. What do a new website and SEO cost?",
    "Please call me after 3.",
  ]) {
    assert.deepEqual(await send({ message }), { status: 200, ok: true, delivered: true }, message);
    assert.equal(arrived.at(-1).f_message, message);
    assert.equal(arrived.at(-1).f_spam_check, undefined, message);
  }
  assert.equal(arrived.length, 5);
});

test("a message that could be a pitch, and a fast one, arrive whole with the reason", async () => {
  const message = "I came across your page. I run a spa and our services need more customers: https://www.riverstonespa.example";
  assert.deepEqual(await send({ message }), { status: 200, ok: true, delivered: true });
  assert.equal(arrived[0].f_message, message);
  assert.match(arrived[0].f_spam_check, /possible sales pitch, or a real request/);
  assert.deepEqual(await send({ elapsed_ms: 900 }), { status: 200, ok: true, delivered: true });
  assert.match(arrived[1].f_spam_check, /sent in 900 ms/);
});

test("a long message loses nothing", async () => {
  const message = "We need help with our site. ".repeat(107).trim();
  assert.ok(message.length > 2900 && message.length <= 3000);
  await send({ message });
  const [first, rest] = [arrived[0].f_message, arrived[0].f_message_rest];
  assert.ok(first.length <= 2000 && rest.length <= 2000);
  assert.equal(first.replace(" [continues in the field message_rest]", "") + rest, message);
});

test("what only a bot does is refused, and nobody is thanked for it", async () => {
  assert.deepEqual(await send({ hp_ttr: "filled" }), { status: 403, ...LOST });
  assert.deepEqual(await send({ name: "https://spam.example" }), { status: 403, ...LOST });
  assert.equal(arrived.length, 0);
});

test("the visitor is asked to call when TTR OS refuses, fails or doesn't answer", async () => {
  for (const [what, bad] of Object.entries({
    refuses: () => Response.json({ ok: false, outcome: "refused", reason: "rate_limit" }),
    "wrong signature": () => Response.json({ ok: false, outcome: "refused", reason: "signature" }, { status: 401 }),
    "says nothing": () => new Response(null, { status: 204 }),
    fails: () => new Response("", { status: 500 }),
    "is silent": () => Promise.reject(new DOMException("", "TimeoutError")),
    "is out of reach": () => Promise.reject(new TypeError("fetch failed")),
  })) {
    answer = bad;
    assert.deepEqual(await send({}), { status: 502, ...LOST }, what);
  }
  arrived = [];
  delete process.env.TTR_FORM_SECRET;
  assert.deepEqual(await send({}), { status: 502, ...LOST });
  assert.equal(arrived.length, 0);
});

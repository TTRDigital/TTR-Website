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
for (const name of ["GHL_LOCATION_ID", "GHL_API_KEY", "RECAPTCHA_SECRET_KEY", "RECAPTCHA_SECRET", "GOOGLE_RECAPTCHA_SECRET_KEY"]) delete process.env[name];
const { POST } = await import("../app/api/lead/route.ts");
const { serviceOptions } = await import("../lib/lead-options.ts");

let delivered;
let hookStatus;
let visitor = 0;
beforeEach(() => {
  delivered = [];
  hookStatus = 200;
  process.env.GHL_WEBHOOK_URL = "https://hook.example/x";
  mock.method(globalThis, "fetch", async (_url, init) => {
    if (hookStatus === 200) delivered.push(JSON.parse(init.body));
    return Response.json({}, { status: hookStatus });
  });
  for (const level of ["info", "warn", "error"]) mock.method(console, level, () => {});
});
afterEach(() => mock.restoreAll());

const lead = { name: "Pat Example", phone: "(305) 555-0142", email: "pat@example.com", business: "Example Spa", service: serviceOptions[0], elapsed_ms: 60000 };
async function send(fields) {
  const headers = { "x-forwarded-for": `198.51.100.${++visitor}` };
  const res = await POST(new Request("https://site.example/api/lead", { method: "POST", headers, body: JSON.stringify({ ...lead, ...fields }) }));
  return { status: res.status, ...(await res.json()) };
}

test("a message that reads as a pitch is delivered whole, and marked", async () => {
  const message = "Got your flyer: 'Double your leads. Free audit of your website.' Please call, 305-555-0142.";
  assert.deepEqual(await send({ message }), { status: 200, ok: true, delivered: true });
  assert.equal(delivered.length, 1);
  assert.equal(delivered[0].message, message);
  assert.equal(delivered[0].spam_check, "likely pitch: double your leads, free audit of your website");
  assert.ok(delivered[0].tags.includes("likely-pitch"));
});

test("an ordinary request is delivered without a mark", async () => {
  await send({ message: "Free audit please. https://www.riverstonespa.example" });
  assert.equal(delivered[0].spam_check, "ok");
});

test("nobody is told that we got it when nobody did", async () => {
  const lost = { ok: false, error: "We could not send your request. Please call us instead." };
  assert.deepEqual(await send({ hp_ttr: "filled" }), { status: 403, ...lost });
  assert.deepEqual(await send({ name: "https://spam.example" }), { status: 403, ...lost });
  hookStatus = 400;
  assert.deepEqual(await send({}), { status: 502, ...lost });
  delete process.env.GHL_WEBHOOK_URL;
  assert.deepEqual(await send({}), { status: 502, ...lost });
  assert.equal(delivered.length, 0);
});

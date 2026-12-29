import test, { afterEach, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";

// lib/ghl.ts is server code for Next: point "@/" at the project folder and leave out the "server-only" guard.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "server-only") return { url: "data:text/javascript,", shortCircuit: true };
    if (specifier.startsWith("@/")) return next(new URL(`../${specifier.slice(2)}.ts`, import.meta.url).href, context);
    return next(specifier, context);
  },
});
const { sendLeadToGhl, sendLeadToWebhook } = await import("../lib/ghl.ts");

const cfg = { locationId: "loc", apiKey: "key" };
const lead = { name: "Ana Diaz", email: "ana@spa.example", phone: "(305) 555-0142", business: "Spa", service: "SEO", message: "Please call me" };
const meta = { at: "2026-12-22T12:00:00Z", ip: "1.2.3.4", userAgent: "test" };

let calls;
let logged;
let answers;
beforeEach(() => {
  calls = [];
  logged = [];
  answers = { upsert: () => Response.json({ contact: { id: "c1" } }), tags: () => Response.json({}), notes: () => Response.json({}) };
  mock.method(globalThis, "fetch", async (url) => {
    const name = String(url).split("/").pop();
    calls.push(name);
    return (answers[name] ?? answers.upsert)();
  });
  mock.method(console, "error", (...args) => logged.push(args.map(String).join(" ")));
});
afterEach(() => mock.restoreAll());

test("a lead is saved when the contact and the note are", async () => {
  assert.equal(await sendLeadToGhl(cfg, lead, meta), "c1");
  assert.deepEqual(calls, ["upsert", "tags", "notes"]);
});

test("a note that is not saved fails the delivery, because the message would be lost", async () => {
  answers.notes = () => Response.json({ message: "Something broke" }, { status: 500 });
  await assert.rejects(sendLeadToGhl(cfg, lead, meta), /notes answered 500: Something broke/);
  assert.equal(calls.filter((c) => c === "notes").length, 2);
});

test("tags that are not saved are logged, and the lead still counts as saved", async () => {
  answers.tags = () => Response.json({ message: "No" }, { status: 400 });
  assert.equal(await sendLeadToGhl(cfg, lead, meta), "c1");
  assert.match(logged[0], /tags answered 400: No/);
});

test("an accepted note is not written twice when its answer is not JSON", async () => {
  answers.notes = () => new Response("Created", { status: 201 });
  assert.equal(await sendLeadToGhl(cfg, lead, meta), "c1");
  assert.equal(calls.filter((c) => c === "notes").length, 1);
});

test("an error for the log holds none of the contact's details", async () => {
  answers.upsert = () =>
    Response.json({ message: ["duplicate of ana@spa.example", "phone +1 (305) 555-0142 is taken"], meta: { contactName: "Ana Diaz" } }, { status: 400 });
  for (const send of [() => sendLeadToGhl(cfg, lead, meta), () => sendLeadToWebhook("https://hook.example/x", lead, meta)])
    await assert.rejects(send, (err) => {
      assert.match(err.message, /answered 400: duplicate of \(email\); phone \(number\) is taken$/);
      return true;
    });
  answers.upsert = () => new Response("<p>Ana Diaz</p>", { status: 400 });
  await assert.rejects(sendLeadToGhl(cfg, lead, meta), /answered 400: \(no message\)$/);
});

test("the tag says why a lead is marked", async () => {
  const sent = [];
  mock.method(globalThis, "fetch", async (_url, init) => (sent.push(JSON.parse(init.body)), Response.json({})));
  for (const spamCheck of ["ok", "likely pitch: we offer seo", "possible pitch: whatsapp", "suspect: sent in 900 ms"])
    await sendLeadToWebhook("https://hook.example/x", lead, meta, spamCheck);
  assert.deepEqual(sent.map((b) => b.tags.slice(3)), [[], ["likely-pitch"], ["possible-pitch"], ["suspected-spam"]]);
});

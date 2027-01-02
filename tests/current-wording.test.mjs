import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { updatedWording, withCurrentWording } from "../lib/current-wording.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8").replaceAll('\\"', '"');
const defaults = ["lib/content.ts", "lib/data/home.ts", "lib/data/services.ts", "lib/data/industries.ts", "app/(site)/about/page.tsx"].map(read).join("\n");

test("every updated line is the one the code uses, and no earlier line is left there", () => {
  for (const [earlier, current] of updatedWording) {
    assert.ok(defaults.includes(current), `not in the code: ${current}`);
    assert.ok(!defaults.includes(earlier), `still in the code: ${earlier}`);
  }
});

test("a current line is never changed again", () => {
  for (const [, current] of updatedWording) assert.equal(withCurrentWording(current), current);
});

test("earlier lines are swapped at any depth, and an editor's own words stay", () => {
  const [earlier, current] = updatedWording.find(([, c]) => c);
  const page = { heading: earlier, faqs: [{ question: "Our own question", answer: `${earlier} More.` }], order: 2, body: null };
  assert.deepEqual(withCurrentWording(page), { heading: current, faqs: [{ question: "Our own question", answer: `${current} More.` }], order: 2, body: null });
});

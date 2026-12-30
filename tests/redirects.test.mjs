// Old addresses on the bare domain and the vercel.app address reach their new page on www in one hop (TTR-5660).
import { test } from "node:test";
import assert from "node:assert/strict";
import { redirects } from "../redirects.ts";

const SITE = "https://www.ttrdigitalmarketing.com";
const hostOf = (r) => r.has?.find((h) => h.type === "host")?.value ?? null;

test("every old address has a one-hop rule on the bare domain and on vercel.app, straight to its page on www", () => {
  const plain = redirects.filter((r) => !hostOf(r) && r.source !== "/:path+/");
  assert.ok(plain.length > 20);
  for (const host of ["ttrdigitalmarketing.com", "ttr-website-nu.vercel.app"]) {
    for (const r of plain) {
      const h = redirects.find((x) => hostOf(x) === host && x.source === r.source);
      assert.ok(h, `${host} ${r.source}`);
      assert.equal(h.destination, `${SITE}${r.destination}`);
      assert.equal(h.statusCode, 301);
    }
  }
});

test("the host rules come before the plain ones (Next uses the first match), and /api is never redirected off the other hosts", () => {
  const firstPlain = redirects.findIndex((r) => !hostOf(r));
  const lastHost = redirects.map((r) => !!hostOf(r)).lastIndexOf(true);
  assert.ok(lastHost < firstPlain);
  for (const r of redirects.filter((x) => hostOf(x) && /:path/.test(x.source))) assert.match(r.source, /\(\?!api\/\)/, r.source);
});

test("www itself keeps its rules as before: no host rule ever names it", () => {
  assert.ok(!redirects.some((r) => hostOf(r) === "www.ttrdigitalmarketing.com"));
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path/posix";
import { PRIVACY_UPDATED, privacyIntro, privacyLines } from "../lib/data/privacy-policy.ts";
import { legalBody } from "../lib/legal-text.ts";
import { GA_ID } from "../lib/analytics.ts";

const text = privacyLines.join("\n");

// Every outside service the browser may talk to (the security policy in next.config.ts), and the name the Privacy Policy gives it.
const NAMED = [
  [/(^|\.)googletagmanager\.com$|(^|\.)google-analytics\.com$|(^|\.)analytics\.google\.com$|^stats\.g\.doubleclick\.net$/, "Google Analytics"],
  [/^www\.google\.com$|^www\.gstatic\.com$|^recaptcha\.google\.com$/, "Google reCAPTCHA"],
  [/^i\.ytimg\.com$|^www\.youtube-nocookie\.com$/, "YouTube"],
  [/(^|\.)vercel-(scripts|insights)\.com$/, "Vercel Web Analytics"],
  [/^portal\.ttrdigitalmarketing\.com$|^ttr-portal\.vercel\.app$/, "TTR OS"],
  [/^cdn\.sanity\.io$/, null], // our own pictures, which visitors get through this site
];

test("the policy names every outside service the site may load", () => {
  const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  const csp = config.slice(config.indexOf("const csp"), config.indexOf('].join("; ")'));
  // https:// and wss:// addresses, and a bare "https:", which allows every site and so matches no name below
  const hosts = new Set([...csp.matchAll(/\b(?:https?|wss?):(?:\/\/(?:\*\.)?)?([^\s"';`/]*)/g)].map((m) => m[1] || m[0]));
  assert.ok(hosts.size > 10);
  for (const host of hosts) {
    const known = NAMED.find(([re]) => re.test(host));
    assert.ok(known, `${host} is allowed in next.config.ts: say what it does in lib/data/privacy-policy.ts, then add it here`);
    if (known[1]) assert.ok(text.includes(known[1]), `the policy doesn't name ${known[1]} (${host})`);
  }
});

test("the policy names everyone the form's details are sent to", () => {
  // /api/lead and every file of ours that it uses. A new package could send too, so it has to be added here by hand.
  const PACKAGES = ["next/server", "server-only", "node:crypto", "zod"];
  const files = new Map();
  const follow = (path) => {
    if (files.has(path)) return;
    const code = readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
    files.set(path, code);
    for (const [, from] of code.matchAll(/(?:\bfrom|\bimport|\bimport\(|\brequire\()\s*["'`]([^"'`]+)["'`]/g)) {
      if (/^(@\/|\.)/.test(from)) follow(`${from.startsWith("@/") ? from.slice(2) : join(dirname(path), from)}`.replace(/(\.ts)?$/, ".ts"));
      else assert.ok(PACKAGES.includes(from), `${path} uses ${from}: if it sends form details, say to whom in lib/data/privacy-policy.ts, then add it here`);
    }
  };
  follow("app/api/lead/route.ts");
  assert.ok(files.has("lib/ttr-os.ts"));
  for (const [path, code] of files) {
    for (const [, host] of code.matchAll(/https?:\/\/([^\s"'`/]+)/g)) {
      if (host === "www.ttrdigitalmarketing.com") continue; // this site
      const known = NAMED.find(([re]) => re.test(host));
      assert.ok(known?.[1] && text.includes(known[1]), `${path} has the address ${host}: say what it gets in lib/data/privacy-policy.ts, then add it above`);
    }
  }
  const sent = privacyLines.find((line) => line.startsWith("When you press the button to send a form"));
  assert.match(sent, /sends your details to TTR OS/);
  assert.doesNotMatch(sent, /GoHighLevel/);
});

test("Google Analytics is described while it is on", () => {
  if (!GA_ID) return;
  assert.match(text, /We use Google Analytics .+ sets cookies/);
  assert.doesNotMatch(text, /do not use advertising cookies or tracking pixels/);
});

test("the text becomes headings, bullets and links, and shows its date", () => {
  const body = legalBody(privacyLines);
  assert.equal(body.length, privacyLines.length);
  assert.equal(new Set(body.flatMap((b) => [b._key, ...b.children.map((c) => c._key)])).size, body.length + body.flatMap((b) => b.children).length);
  assert.ok(body.every((b) => b.children.length && b.children.every((c) => !/\*\*|\]\(|^## |^- /.test(c.text))));
  assert.ok(body.some((b) => b.style === "h2") && body.some((b) => b.listItem === "bullet") && body.some((b) => b.markDefs.length));
  assert.ok(privacyIntro.includes(PRIVACY_UPDATED) && !Number.isNaN(Date.parse(PRIVACY_UPDATED)));
});

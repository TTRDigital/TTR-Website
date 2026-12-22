import { createHmac } from "node:crypto";
import type { LeadInput } from "./lead";

/*
 * The lead's copy for TTR OS, sent by the server and signed (TTR-4674; the TTR OS form contract, TTR-4129).
 *
 * Until now TTR OS got this site's leads only from the tracker in the visitor's browser, which can't be signed and which TTR OS answers
 * with an empty 204 whether it kept the lead or not. Now /api/lead sends the copy itself, next to GoHighLevel (unchanged), and the
 * form carries data-ttr-skip so the tracker doesn't send a second one. The fields are the ones the tracker sent: k, p, r, u and f_<field>.
 *
 * Signed with TTR_FORM_SECRET (server only, in Vercel; made in TTR OS under TTR Digital Marketing > Integrations > Form secret): the
 * body also carries ttr_bot=unknown (no BotID here; TTR OS keeps such a lead, tagged "unverified"), ttr_ip (the visitor) and ttr_ts
 * (now), and x-ttr-signature is the lowercase hex HMAC-SHA256 of the exact body. TTR OS then answers JSON, and only 200 with ok=true
 * means it kept the lead. Without the secret the copy goes unsigned and any 2xx counts. The site's own spam checks stay in /api/lead:
 * no hp_ttr or timing is sent, so TTR OS doesn't judge them again.
 *
 * No imports from the app (a type import only), so `node --test` runs it (tests/ttr-os-lead.test.mjs).
 */

/** The site's public TTR OS key, the tracker's (components/analytics/TtrTracker.tsx). "off" turns the copy off with the tracker. */
export function siteKey(env: Record<string, string | undefined> = process.env): string {
  const v = (env.NEXT_PUBLIC_TTR_SITE_KEY ?? "").trim();
  return v === "off" ? "" : v || "IVtje4aMphQnc_SHTXgQdQ";
}
export const osUrl = (env: Record<string, string | undefined> = process.env) =>
  ((env.TTR_OS_URL ?? "").trim() || "https://portal.ttrdigitalmarketing.com").replace(/\/$/, "");
export const formSecret = (env: Record<string, string | undefined> = process.env) => (env.TTR_FORM_SECRET ?? "").trim();

/** TTR OS reads at most this many characters of a body and checks the signature on what it read; it keeps 2,000 characters of a field. */
export const MAX_BODY = 60_000, MAX_FIELD = 2_000;

const pathOf = (url: string | undefined) => { try { return new URL(url || "/", "https://www.ttrdigitalmarketing.com").pathname; } catch { return "/"; } };

/** The fields TTR OS gets, under the names the tracker used (the form's own field names). */
export function osFields(lead: LeadInput, key: string, spamCheck = "ok"): URLSearchParams {
  const b = new URLSearchParams({ k: key, p: pathOf(lead.page_url), r: lead.referrer || "", u: lead.landing_page || lead.page_url || "" });
  const add = (name: string, v: string | boolean | undefined) => { if (v !== undefined && v !== "" && v !== false) b.set(`f_${name}`, String(v === true ? "yes" : v).slice(0, MAX_FIELD)); };
  add("name", lead.name); add("phone", lead.phone); add("email", lead.email); add("business", lead.business); add("website", lead.website);
  add("service", lead.service); add("message", lead.message);
  add("sms_consent_service", lead.sms_consent_service); add("sms_consent_marketing", lead.sms_consent_marketing);
  for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const) add(k, lead[k]);
  if (spamCheck !== "ok") add("spam_check", spamCheck);
  return b;
}

/** The exact string to send and sign: the fields plus ttr_bot, ttr_ip and ttr_ts, cut to fit what TTR OS reads so the whole body is signed. */
export function signedBody(base: URLSearchParams, visitorIp: string, now: number = Date.now()): string {
  const entries = [...base].map(([k, v]): [string, string] => [k, v.slice(0, MAX_FIELD)]);
  entries.push(["ttr_bot", "unknown"], ["ttr_ip", visitorIp.split(",")[0].trim().slice(0, 64)], ["ttr_ts", String(now)]);
  let body = new URLSearchParams(entries).toString();
  while (body.length > MAX_BODY - 1_000) {
    let longest = 0;
    for (let i = 1; i < entries.length; i++) if (entries[i][1].length > entries[longest][1].length) longest = i;
    if (entries[longest][1].length < 16) break;
    entries[longest][1] = entries[longest][1].slice(0, Math.floor(entries[longest][1].length / 2));
    body = new URLSearchParams(entries).toString();
  }
  return body;
}

/** x-ttr-signature: lowercase hex HMAC-SHA256 of the raw body, keyed with the form secret. */
export const signature = (rawBody: string, secret: string) => createHmac("sha256", secret).update(rawBody, "utf8").digest("hex");

const word = (v: unknown) => (typeof v === "string" && /^[a-z0-9_]{1,40}$/i.test(v) ? v : undefined);

/** Kept: signed, only 200 with ok=true; unsigned, any 2xx. retry: 5xx or 429. The reason carries TTR OS's words only, never the visitor's details. */
export function readAnswer(status: number, json: unknown, signed: boolean): { kept: boolean; retry: boolean; why: string } {
  const j = json && typeof json === "object" ? (json as Record<string, unknown>) : {};
  const kept = signed ? status === 200 && j.ok === true : status >= 200 && status < 300;
  const words = [word(j.outcome) && `outcome ${word(j.outcome)}`, word(j.reason) && `reason ${word(j.reason)}`].filter(Boolean).join(", ");
  return { kept, retry: status >= 500 || status === 429, why: kept ? "" : `TTR OS answered ${status}${words ? ` (${words})` : ""}${signed ? "" : " to an unsigned send"}` };
}

/**
 * Sends the lead's copy to TTR OS (one retry on a 5xx, 429 or network error). Resolves when TTR OS kept it; rejects with the reason
 * otherwise. Without a site key (the tracker turned off) there is nothing to send: it rejects with "off".
 */
export async function sendLeadToTtrOs(
  lead: LeadInput,
  meta: { ip: string; userAgent: string },
  spamCheck = "ok",
  env: Record<string, string | undefined> = process.env,
  fetchFn: typeof fetch = fetch,
  now: number = Date.now(),
): Promise<void> {
  const key = siteKey(env);
  if (!key) throw new Error("off");
  const fields = osFields(lead, key, spamCheck), secret = formSecret(env);
  const headers: Record<string, string> = {
    "content-type": "application/x-www-form-urlencoded",
    "user-agent": meta.userAgent || "Mozilla/5.0 (ttrdigitalmarketing.com form)",
    origin: "https://www.ttrdigitalmarketing.com",
    ...(meta.ip && meta.ip !== "unknown" ? { "x-forwarded-for": meta.ip } : {}),
  };
  const body = secret ? signedBody(fields, meta.ip === "unknown" ? "" : meta.ip, now) : fields.toString();
  if (secret) headers["x-ttr-signature"] = signature(body, secret);
  let why = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetchFn(`${osUrl(env)}/api/site/form`, { method: "POST", headers, body, signal: AbortSignal.timeout(8000), cache: "no-store" });
      const a = readAnswer(res.status, secret ? await res.json().catch(() => null) : null, !!secret);
      if (a.kept) return;
      why = a.why;
      if (!a.retry) break;
    } catch (err) {
      why = `TTR OS unreachable (${(err as Error)?.name || "error"})`;
    }
    if (attempt === 0) await new Promise((r) => setTimeout(r, 600));
  }
  throw new Error(why);
}

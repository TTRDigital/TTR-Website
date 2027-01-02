import { createHmac } from "node:crypto";

/**
 * The website's copy of a form message for TTR OS, where every lead is kept (POST /api/site/form, the same signed
 * contract as the agency's client sites: TTR-4129; ported from the Cielo site for TTR-4581, Jan 2027: no GoHighLevel copy).
 *
 * The body is signed with the site's form secret (TTR_FORM_SECRET in Vercel), so TTR OS answers what it did with the
 * message: JSON { ok, outcome, reason }. Only 200 with ok=true means it was kept.
 *
 * The site key says which TTR OS site the lead belongs to. It is public (the tracker tag ships it), so the key the
 * tracker uses is the default; TTR_SITE_KEY overrides it.
 */

type Env = Record<string, string | undefined>;

export const TTR_OS_URL = "https://portal.ttrdigitalmarketing.com";
const ORIGIN = "https://www.ttrdigitalmarketing.com";
/** The tracker's public key for this site (components/analytics/TtrTracker.tsx). */
export const SITE_KEY = "IVtje4aMphQnc_SHTXgQdQ";

const clean = (v: string | undefined) => v?.trim().replace(/^["']|["']$/g, "").trim() || "";

/** Both settings, or null with the name of what is missing. */
export function ttrOsSettings(env: Env = process.env): { settings: { url: string; key: string; secret: string } | null; missing: string[] } {
  const key = clean(env.TTR_SITE_KEY) || clean(env.NEXT_PUBLIC_TTR_SITE_KEY === "off" ? "" : env.NEXT_PUBLIC_TTR_SITE_KEY) || SITE_KEY;
  const secret = clean(env.TTR_FORM_SECRET);
  const missing = [!key && "TTR_SITE_KEY", !secret && "TTR_FORM_SECRET"].filter((v) => v !== false);
  return { settings: key && secret ? { url: (clean(env.TTR_OS_URL) || TTR_OS_URL).replace(/\/$/, ""), key, secret } : null, missing };
}

export type TtrOsLead = {
  form: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  /** The form's other fields, by label (business, service, SMS consent): each goes as f_<label>, like the other sites' copies. */
  fields?: Record<string, string>;
  /** The page's address, with any campaign codes. */
  page: string;
  /** Where the visit came from (TTR-6106): its first referrer and landing address (with any campaign codes), from the form's ttr_r and
   *  ttr_u. TTR OS works out the source from them; the codes also go as f_utm_*, f_gclid and f_fbclid. */
  referrer?: string;
  landing?: string;
  /** Why this site was unsure about the message (empty: it wasn't). Goes as f_spam_check. */
  spamCheck?: string;
  /** TTR OS files it as a test and alerts nobody. */
  test?: boolean;
  ip?: string;
  userAgent?: string;
};

/** TTR OS keeps 2,000 characters of a field, and reads (and checks the signature on) the first 60,000 of the body. */
const MAX_MESSAGE = 2000;
const MORE = " [continues in the field message_rest]";

/** The form takes 3,000 characters, so a long message goes in two fields: nothing of it is lost. */
const splitMessage = (s: string): Record<string, string> => {
  if (s.length <= MAX_MESSAGE) return { f_message: s };
  const at = MAX_MESSAGE - MORE.length;
  return { f_message: s.slice(0, at) + MORE, f_message_rest: s.slice(at, at + MAX_MESSAGE) };
};

/** The campaign codes TTR OS reads from a form (f_<code>), the same list as the tracker's. */
export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const;

/** A web address, or "" (the form's hidden inputs are the visitor's to change). */
const webAddress = (v: string | undefined) => {
  try {
    const u = new URL(String(v || "").trim());
    return /^https?:$/.test(u.protocol) ? u.href.slice(0, 1000) : "";
  } catch {
    return "";
  }
};

/** A field label as a form key: "SMS consent (service)" -> "sms_consent_service". */
const keyOf = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40) || "field";
/** Keys the copy sets itself; a field with the same key never replaces them. */
const OWN = new Set(["form", "name", "email", "phone", "message", "message_rest", "spam_check", "test", ...ATTRIBUTION_KEYS]);

/** The exact text to send and sign. With these limits it stays under 60,000 characters in any script. */
export function ttrOsBody(lead: TtrOsLead, key: string, now = Date.now()): string {
  let path = "/";
  try {
    path = new URL(lead.page).pathname;
  } catch {}
  const landing = webAddress(lead.landing) || lead.page.slice(0, 1000);
  const codes: Record<string, string> = {};
  try {
    const q = new URL(landing).searchParams;
    for (const k of ATTRIBUTION_KEYS) {
      const v = (q.get(k) || "").trim();
      if (v) codes[`f_${k}`] = v.slice(0, 300);
    }
  } catch {}
  const extra: Record<string, string> = {};
  for (const [label, value] of Object.entries(lead.fields || {})) {
    const k = keyOf(label);
    if (OWN.has(k) || extra[`f_${k}`] !== undefined || !String(value).trim()) continue;
    if (Object.keys(extra).length >= 20) break;
    extra[`f_${k}`] = String(value).slice(0, MAX_MESSAGE);
  }
  return new URLSearchParams({
    k: key,
    p: path.slice(0, 300),
    r: webAddress(lead.referrer),
    u: landing,
    f_form: lead.form.slice(0, 100),
    f_name: lead.name.slice(0, 200),
    f_email: lead.email.slice(0, 254),
    f_phone: lead.phone.slice(0, 100),
    ...splitMessage(lead.message),
    ...extra,
    ...codes,
    ...(lead.spamCheck ? { f_spam_check: `The website was not sure about this message: ${lead.spamCheck}`.slice(0, 500) } : {}),
    ...(lead.test ? { f_test: "1" } : {}),
    // This site runs no BotID check: "unknown" is kept, tagged unverified and screened as usual.
    ttr_bot: "unknown",
    // The visitor's address, so that TTR OS's limits count the visitor and not this server.
    ttr_ip: (lead.ip || "").slice(0, 64),
    // TTR OS refuses a message signed more than 5 minutes ago.
    ttr_ts: String(now),
  }).toString();
}

/** x-ttr-signature: lowercase hex HMAC-SHA256 of the body, keyed with the form secret. */
export const ttrOsSignature = (body: string, secret: string) => createHmac("sha256", secret).update(body, "utf8").digest("hex");

/** TTR OS's own short words only: an answer must never carry a visitor's details into the log. */
const word = (v: unknown) => (typeof v === "string" && /^[a-z0-9_]{1,40}$/i.test(v) ? v : "");

/** What TTR OS did with a message it kept. "not_customer": it took it for a sales pitch and filed it apart. */
export type Kept = { outcome: string };

/**
 * Hands the lead to TTR OS, with one more try when it is busy, down or out of reach. A silent TTR OS gets no second
 * try: it may have the lead, and the visitor is waiting. Resolves when TTR OS says that it kept the lead; otherwise
 * rejects with a reason that is safe to log.
 */
export async function sendToTtrOs(lead: TtrOsLead, { url, key, secret }: { url: string; key: string; secret: string }): Promise<Kept> {
  let why = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 600));
    const body = ttrOsBody(lead, key);
    try {
      const res = await fetch(`${url}/api/site/form`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "User-Agent": lead.userAgent || "Mozilla/5.0 (ttrdigitalmarketing.com form)",
          ...(lead.ip ? { "X-Forwarded-For": lead.ip } : {}),
          Origin: ORIGIN,
          "x-ttr-signature": ttrOsSignature(body, secret),
        },
        body,
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      });
      const answer = ((await res.json().catch(() => null)) || {}) as { ok?: unknown; outcome?: unknown; reason?: unknown };
      if (res.status === 200 && answer.ok === true) return { outcome: word(answer.outcome) };
      const words = [word(answer.outcome), word(answer.reason)].filter(Boolean).join(", ");
      why = `answered ${res.status}${words ? ` (${words})` : ""}`;
      if (res.status !== 429 && res.status < 500) break;
    } catch (err) {
      const name = word((err as Error)?.name) || "error";
      why = name === "TimeoutError" ? "did not answer in time" : `could not be reached (${name})`;
      if (name === "TimeoutError") break;
    }
  }
  throw new Error(`TTR OS ${why}: look whether the lead is there`);
}

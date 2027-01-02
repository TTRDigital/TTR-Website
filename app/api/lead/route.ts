import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
import { MIN_FILL_MS } from "@/lib/lead-options";
import { sendToTtrOs, ttrOsSettings } from "@/lib/ttr-os";
import { SMS_CONSENT, SMS_CONSENT_VERSION } from "@/lib/sms-consent";
import { recaptchaSecret, verifyRecaptcha } from "@/lib/recaptcha";
import { linkInName, pitchVerdict } from "@/lib/spam";

/* Best-effort per-IP rate limit (per server instance). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

/** Nobody has this request, so the visitor is asked to call, never told that we got it. */
const notSent = (status: number) =>
  NextResponse.json({ ok: false, error: "We could not send your request. Please call us instead." }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please call us instead." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form.", fields: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }
  const lead = parsed.data;
  const meta = { at: new Date().toISOString(), ip, userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? "" };

  // Human check (Google reCAPTCHA "I'm not a robot"). On when
  // RECAPTCHA_SECRET_KEY is set. No tick or a rejected answer blocks the lead
  // and the visitor is asked to tick again or call. reCAPTCHA being
  // unreachable still delivers the lead with a flag, so nobody is lost.
  let captchaNote = "";
  if (recaptchaSecret()) {
    const captchaError = {
      ok: false,
      code: "captcha",
      error: "Please tick \u201cI\u2019m not a robot\u201d below the form and send again, or call us and we will help right away.",
    };
    if (!lead.captcha_token) {
      console.warn("[lead] Blocked: no reCAPTCHA token", lead.email);
      return NextResponse.json(captchaError, { status: 400 });
    }
    const check = await verifyRecaptcha(lead.captcha_token, ip);
    if (check.verdict === "block") {
      console.warn("[lead] Blocked by reCAPTCHA:", check.note, lead.email);
      return NextResponse.json(captchaError, { status: 403 });
    }
    if (check.verdict === "flag") captchaNote = check.note;
  }

  // Two signs of a bot, and the only sends that are refused here: a filled hidden field (people never see it, and autofill is kept
  // out of it with autocomplete off) and a web address as the name.
  if (lead.hp_ttr || linkInName(lead.name)) {
    console.warn(`[lead] Refused as spam (${lead.hp_ttr ? "hidden field filled" : "link in name"})`, lead.email);
    return notSent(403);
  }

  // Everything else goes to TTR OS. Where this site is unsure it says why, and TTR OS's own screen decides: no list of phrases
  // tells a seller from a customer every time (lib/spam.ts), and a fast send can be a fast typist.
  const tooFast = lead.elapsed_ms !== undefined && lead.elapsed_ms < MIN_FILL_MS;
  const pitch = pitchVerdict(lead.message);
  const spamCheck = [
    tooFast ? `sent in ${lead.elapsed_ms} ms` : "",
    captchaNote,
    pitch ? `possible sales pitch, or a real request (${pitch})` : "",
  ]
    .filter(Boolean)
    .join("; ");

  // Every lead goes to TTR OS, signed with the site's form secret (TTR-4581, Jan 2027: no GoHighLevel copy). TTR OS keeps it,
  // sends the team's alerts and answers what it did; "delivered" means TTR OS kept it. The form carries data-ttr-skip, so the
  // tracker doesn't file the same lead a second time.
  const { settings, missing } = ttrOsSettings();
  if (!settings) {
    console.error(`[lead] Not sent: ${missing.join(" and ")} is not set in Vercel. The visitor was asked to call.`);
    return notSent(502);
  }
  // The SMS consent record (Twilio A2P 10DLC) goes with the lead, as GoHighLevel had it: each opt-in apart, the exact wording
  // agreed to, the version, and when, where and from which address (only when a box was ticked).
  const service = lead.sms_consent_service === true, marketing = lead.sms_consent_marketing === true, anyConsent = service || marketing;
  const fields: Record<string, string> = {
    Business: lead.business,
    Website: lead.website ?? "",
    Service: lead.service,
    "SMS consent (service)": service ? "yes" : "no",
    "SMS consent (marketing)": marketing ? "yes" : "no",
    "SMS consent version": lead.sms_consent_version || SMS_CONSENT_VERSION,
    "SMS consent service text": service ? SMS_CONSENT.service : "",
    "SMS consent marketing text": marketing ? SMS_CONSENT.marketing : "",
    "SMS consent at": anyConsent ? meta.at : "",
    "SMS consent page": anyConsent ? lead.page_url ?? "" : "",
    "SMS consent IP": anyConsent ? ip : "",
    "SMS consent browser": anyConsent ? meta.userAgent : "",
  };
  const message = [lead.message ?? "", captchaNote ? `(reCAPTCHA: ${captchaNote})` : ""].filter(Boolean).join("\n\n");
  // A test from the agency's own address with [TEST] in it: TTR OS files it as a test and alerts nobody.
  const test = /\[test\]/i.test(`${lead.name} ${lead.message ?? ""}`) && /@ttrdigitalmarketing\.com$/i.test(lead.email);
  try {
    const kept = await sendToTtrOs(
      {
        form: "Website form",
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        message,
        fields,
        page: lead.page_url || "https://www.ttrdigitalmarketing.com/",
        referrer: lead.referrer,
        landing: lead.landing_page,
        spamCheck,
        test,
        ip,
        userAgent: meta.userAgent,
      },
      settings,
    );
    console.info(
      "[lead] Kept by TTR OS",
      kept.outcome || "",
      `sms service=${lead.sms_consent_service ? "yes" : "no"} marketing=${lead.sms_consent_marketing ? "yes" : "no"}`,
      spamCheck ? `(${spamCheck})` : "",
    );
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[lead]", (err as Error).message);
  }
  // Nothing saved the lead. Tell the visitor so they can call instead of
  // believing a lost lead went through.
  return notSent(502);
}

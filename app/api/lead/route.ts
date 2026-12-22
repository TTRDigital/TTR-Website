import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
import { MIN_FILL_MS } from "@/lib/lead-options";
import { ghlConfig, ghlWebhookUrl, sendLeadToGhl, sendLeadToWebhook } from "@/lib/ghl";
import { recaptchaSecret, verifyRecaptcha } from "@/lib/recaptcha";
import { pitchVerdict } from "@/lib/spam";
import { sendLeadToTtrOs, siteKey } from "@/lib/ttr-os-lead";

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

  // Sellers pitching their own services through the form (lib/spam.ts): never delivered, the sender still sees success, logged for review.
  const pitch = pitchVerdict({ name: lead.name, message: lead.message, business: lead.business });
  if (pitch.spam) {
    console.warn("[lead] Dropped as a pitch:", pitch.reason, lead.email);
    return NextResponse.json({ ok: true });
  }
  // A filled hidden field is a bot: people never see it (autofill is kept out of it with autocomplete off). Dropped on its own.
  if (lead.hp_ttr) {
    console.warn("[lead] Dropped as spam (hidden field filled)", lead.email);
    return NextResponse.json({ ok: true });
  }

  // Spam: drop only when both signals agree (hidden field filled AND sent
  // faster than a person can type). One signal alone can be autofill or a
  // fast typist, so that lead is delivered with a "suspected-spam" tag.
  const trapFilled = !!lead.hp_ttr;
  const tooFast = lead.elapsed_ms !== undefined && lead.elapsed_ms < MIN_FILL_MS;
  if (trapFilled && tooFast) {
    console.warn("[lead] Dropped as spam (hidden field filled and sent in", lead.elapsed_ms, "ms)", lead.email);
    return NextResponse.json({ ok: true });
  }
  const spamCheck = trapFilled
    ? "suspect: hidden field filled"
    : tooFast
      ? `suspect: sent in ${lead.elapsed_ms} ms`
      : captchaNote
        ? `suspect: ${captchaNote}`
        : "ok";

  const webhookUrl = ghlWebhookUrl();
  const cfg = ghlConfig();
  const osKey = siteKey();
  if (!webhookUrl && !cfg && !osKey) {
    console.warn(
      "[lead] No delivery configured. Lead accepted but NOT sent anywhere. Add GHL_WEBHOOK_URL (or GHL_LOCATION_ID + GHL_API_KEY) in Vercel.",
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  // GoHighLevel's webhook and API, and the TTR OS copy (lib/ttr-os-lead.ts: signed with TTR_FORM_SECRET, so it counts only when
  // TTR OS kept the lead), run side by side; the lead counts as saved if any of them works. The form carries data-ttr-skip, so
  // the TTR OS tracker in the browser no longer sends its own copy.
  const jobs: { name: string; run: Promise<unknown> }[] = [];
  if (webhookUrl) jobs.push({ name: "webhook", run: sendLeadToWebhook(webhookUrl, lead, meta, spamCheck) });
  if (cfg) jobs.push({ name: "api", run: sendLeadToGhl(cfg, lead, meta, spamCheck) });
  if (osKey) jobs.push({ name: "ttr-os", run: sendLeadToTtrOs(lead, meta, spamCheck) });
  const results = await Promise.allSettled(jobs.map((j) => j.run));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] ${jobs[i].name === "ttr-os" ? "TTR OS" : `GoHighLevel ${jobs[i].name}`} delivery failed`, r.reason);
  });

  if (results.some((r) => r.status === "fulfilled")) {
    console.info(
      "[lead] Delivered via",
      jobs.filter((_, i) => results[i].status === "fulfilled").map((j) => j.name).join(" + "),
      `sms service=${lead.sms_consent_service ? "yes" : "no"} marketing=${lead.sms_consent_marketing ? "yes" : "no"}`,
      spamCheck === "ok" ? "" : `(${spamCheck})`,
    );
    return NextResponse.json({ ok: true, delivered: true });
  }
  // Nothing saved the lead. Tell the visitor so they can call instead of
  // believing a lost lead went through.
  return NextResponse.json({ ok: false, error: "We could not send your request. Please call us instead." }, { status: 502 });
}

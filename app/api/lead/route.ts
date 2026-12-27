import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
import { MIN_FILL_MS } from "@/lib/lead-options";
import { ghlConfig, ghlWebhookUrl, sendLeadToGhl, sendLeadToWebhook } from "@/lib/ghl";
import { recaptchaSecret, verifyRecaptcha } from "@/lib/recaptcha";
import { pitchVerdict } from "@/lib/spam";

/* Best-effort per-IP rate limit (per server instance). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 10;
/** Sends without the human check, because it could not load. */
const MAX_UNCHECKED_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(key: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > max;
}

const TOO_MANY = "Too many requests. Please call us instead.";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, MAX_PER_WINDOW)) {
    return NextResponse.json({ ok: false, error: TOO_MANY }, { status: 429 });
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
  const tooFast = lead.elapsed_ms !== undefined && lead.elapsed_ms < MIN_FILL_MS;
  const meta = { at: new Date().toISOString(), ip, userAgent: request.headers.get("user-agent")?.slice(0, 300) ?? "" };

  // Human check (Google reCAPTCHA "I'm not a robot"). On when
  // RECAPTCHA_SECRET_KEY is set. No tick or a rejected answer blocks the lead
  // and the visitor is asked to tick again or call. reCAPTCHA being
  // unreachable, from here or from the visitor's browser (some ad blockers and
  // office networks stop it), still delivers the lead with a flag, so nobody is
  // lost. Nothing vouches for a send from such a browser, so it is held to
  // tighter limits, which tell the visitor, and it can't sign a phone number
  // up for text messages.
  let captchaNote = "";
  if (recaptchaSecret()) {
    const captchaError = {
      ok: false,
      code: "captcha",
      error: "Please tick \u201cI\u2019m not a robot\u201d below the form and send again, or call us and we will help right away.",
    };
    if (!lead.captcha_token && lead.captcha_unavailable) {
      if (tooFast || lead.elapsed_ms === undefined) {
        console.warn("[lead] Blocked: no reCAPTCHA in the browser and sent too fast", lead.email);
        return NextResponse.json(
          { ...captchaError, error: "Your request has not been sent yet. Please press the button again, or call us and we will help right away." },
          { status: 400 },
        );
      }
      if (rateLimited(`unchecked ${ip}`, MAX_UNCHECKED_PER_WINDOW)) {
        console.warn("[lead] Blocked: too many sends without reCAPTCHA", lead.email);
        return NextResponse.json({ ...captchaError, error: TOO_MANY }, { status: 429 });
      }
      captchaNote = "robot check could not load in the visitor's browser";
      if (lead.sms_consent_service || lead.sms_consent_marketing) captchaNote += ", so the text message sign-up was not kept";
      lead.sms_consent_service = lead.sms_consent_marketing = false;
    } else if (!lead.captcha_token) {
      console.warn("[lead] Blocked: no reCAPTCHA token", lead.email);
      return NextResponse.json(captchaError, { status: 400 });
    } else {
      const check = await verifyRecaptcha(lead.captcha_token, ip);
      if (check.verdict === "block") {
        console.warn("[lead] Blocked by reCAPTCHA:", check.note, lead.email);
        return NextResponse.json(captchaError, { status: 403 });
      }
      if (check.verdict === "flag") captchaNote = check.note;
    }
  }

  // Sellers pitching their own services through the form (lib/spam.ts): a plain pitch is never delivered, the sender still sees success, logged for
  // review. A message that could be either is delivered below, marked as a possible pitch.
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
        : pitch.suspect
          ? `possible pitch: ${pitch.reason}`
          : "ok";

  const webhookUrl = ghlWebhookUrl();
  const cfg = ghlConfig();
  if (!webhookUrl && !cfg) {
    console.warn(
      "[lead] No delivery configured. Lead accepted but NOT sent anywhere. Add GHL_WEBHOOK_URL (or GHL_LOCATION_ID + GHL_API_KEY) in Vercel.",
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  // Webhook and API run side by side; the lead counts as saved if either works.
  const jobs: { name: string; run: Promise<unknown> }[] = [];
  if (webhookUrl) jobs.push({ name: "webhook", run: sendLeadToWebhook(webhookUrl, lead, meta, spamCheck) });
  if (cfg) jobs.push({ name: "api", run: sendLeadToGhl(cfg, lead, meta, spamCheck) });
  const results = await Promise.allSettled(jobs.map((j) => j.run));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`[lead] GoHighLevel ${jobs[i].name} delivery failed`, r.reason);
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

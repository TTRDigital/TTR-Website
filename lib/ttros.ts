import "server-only";
import type { LeadInput } from "@/lib/lead";
import { siteUrl } from "@/lib/site";

/**
 * The website's form goes to TTR OS (Kia, Dec 18: "it needs to be part of TTR OS form"). TTR OS saves the lead, screens it (hidden field, speed,
 * seller pitches into "Not a customer"), and sends the team's alert for real leads only. Nothing else receives a lead. The site key is public.
 */
const OS_URL = (process.env.TTR_OS_URL || "https://portal.ttrdigitalmarketing.com").replace(/\/$/, "");
const SITE_KEY = (process.env.NEXT_PUBLIC_TTR_SITE_KEY && process.env.NEXT_PUBLIC_TTR_SITE_KEY !== "off" ? process.env.NEXT_PUBLIC_TTR_SITE_KEY : "IVtje4aMphQnc_SHTXgQdQ").trim();

const pathOf = (u: string | undefined) => { try { return new URL(u || "", siteUrl).pathname || "/"; } catch { return "/"; } };

/** True when TTR OS took the lead (any answer below 500; the public form answer never says more). */
export async function sendLeadToTtrOs(lead: LeadInput, ip: string, userAgent: string): Promise<boolean> {
  const f: Record<string, string | undefined> = {
    name: lead.name, phone: lead.phone, email: lead.email, business: lead.business, website: lead.website, service: lead.service, message: lead.message,
    sms_service_consent: lead.sms_consent_service ? "yes" : "no", sms_marketing_consent: lead.sms_consent_marketing ? "yes" : "no",
    utm_source: lead.utm_source, utm_medium: lead.utm_medium, utm_campaign: lead.utm_campaign, utm_term: lead.utm_term, utm_content: lead.utm_content,
    gclid: lead.gclid, fbclid: lead.fbclid,
  };
  const body = new URLSearchParams({ k: SITE_KEY, p: pathOf(lead.page_url), u: lead.landing_page || lead.page_url || "", r: lead.referrer || "" });
  for (const [key, v] of Object.entries(f)) if (v) body.set(`f_${key}`, v.slice(0, 2000));
  if (lead.hp_ttr) body.set("ttr_hp", lead.hp_ttr);
  if (lead.elapsed_ms !== undefined) body.set("ttr_ms", String(lead.elapsed_ms));
  try {
    const r = await fetch(`${OS_URL}/api/site/form`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", "user-agent": userAgent || "Mozilla/5.0 (ttrdigitalmarketing.com form)", "x-forwarded-for": ip === "unknown" ? "" : ip, origin: siteUrl },
      body, signal: AbortSignal.timeout(8000),
    });
    if (r.status >= 500) console.error("[lead] TTR OS answered", r.status);
    return r.status < 500;
  } catch (e) { console.error("[lead] TTR OS not reachable", String(e)); return false; }
}

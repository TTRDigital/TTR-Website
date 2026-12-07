type Params = Record<string, string | number | undefined>;
export type TrackEvent = "generate_lead" | "click_to_call" | "phone_call_click" | "audit_cta_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    __ttrEvents?: [TrackEvent, Params][];
  }
}

// TTR's own GA4 web stream (TTR-3457: with no env var set the site sent nothing to GA4). "off" turns it off.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID === "off" ? "" : process.env.NEXT_PUBLIC_GA_ID || "G-JS4V4Q39JV";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const analyticsEnabled = !!(GA_ID || GTM_ID);

/**
 * Sends an event to GTM (dataLayer) and GA4 (gtag). The tags load on the
 * first interaction, so GA events fired before gtag exists are queued and
 * flushed by the loader. GTM reads earlier dataLayer pushes on its own.
 */
export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined" || !analyticsEnabled) return;
  try {
    if (GTM_ID) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, ...params });
    }
    if (GA_ID) {
      if (window.gtag) window.gtag("event", event, params);
      else (window.__ttrEvents ??= []).push([event, params]);
    }
  } catch {
    /* never let analytics break the page */
  }
}

export function flushQueuedEvents() {
  const queue = window.__ttrEvents;
  if (!queue?.length || !window.gtag) return;
  window.__ttrEvents = [];
  for (const [event, params] of queue) window.gtag("event", event, params);
}

/*
 * Conversion events TTR OS counts (TTR-3457): phone_call_click for the first tap on a phone link in a page load (a second
 * tap is the same call), and generate_lead only for a form the server really delivered. No number or personal data.
 */
let phoneTapSent = false;

/** True the first time a tel: link is tapped in this page load, false after that and for any other link. */
export function firstPhoneTap(href: string) {
  if (phoneTapSent || !href.startsWith("tel:")) return false;
  phoneTapSent = true;
  return true;
}

/**
 * True only when /api/lead says it delivered the lead ({ ok: true, delivered: true }). The spam trap answers { ok: true }
 * and an unconfigured inbox { ok: true, delivered: false }: neither is a lead.
 */
export function leadDelivered(body: unknown) {
  return !!body && typeof body === "object" && (body as { delivered?: unknown }).delivered === true;
}

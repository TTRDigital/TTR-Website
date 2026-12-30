type Params = Record<string, string | number | undefined>;
export type TrackEvent = "generate_lead" | "click_to_call" | "phone_call_click" | "audit_cta_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// TTR's own GA4 web stream (TTR-3457: with no env var set the site sent nothing to GA4). "off" turns it off.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID === "off" ? "" : process.env.NEXT_PUBLIC_GA_ID || "G-JS4V4Q39JV";
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const analyticsEnabled = !!(GA_ID || GTM_ID);

/**
 * GA4 for every visitor (TTR-3457 follow-up). Until Dec 2026 gtag.js loaded only on the first scroll, tap or key
 * press, so a visitor who just read the page was never counted, and the GA4 id was in no page's HTML (TTR OS's daily
 * site check reads the HTML, saw no tag and flagged GA4 as missing). This inline snippet ships in every page's HTML:
 * it defines gtag and queues the page view at once, then loads gtag.js on the first interaction or GA4_DELAY_MS after
 * the load event, whichever comes first. Loading after the load event keeps it off the first paint and LCP (the body
 * font swaps in at the load event, see app/layout.tsx), the same way the TTR OS tracker loads.
 */
export const GA4_DELAY_MS = 2500;
const INTERACTIONS = ["pointerdown", "keydown", "touchstart", "scroll"];

/** Pure: the inline GA4 snippet for one measurement id. Runs once per page load, even if rendered twice. */
export function ga4Snippet(id: string, delayMs = GA4_DELAY_MS) {
  if (!/^G-[A-Z0-9]{4,16}$/.test(id)) return "";
  const src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  return `(function(){if(window.__ttrGa4)return;window.__ttrGa4=1;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};gtag("js",new Date());gtag("config",${JSON.stringify(id)});var ev=${JSON.stringify(INTERACTIONS)},done=0;function go(){if(done)return;done=1;ev.forEach(function(e){removeEventListener(e,go,true)});var s=document.createElement("script");s.async=true;s.src=${JSON.stringify(src)};document.head.appendChild(s)}ev.forEach(function(e){addEventListener(e,go,{passive:true,capture:true})});function later(){setTimeout(go,${Math.max(0, Math.round(delayMs))})}if(document.readyState==="complete")later();else addEventListener("load",later,{once:true})})();`;
}

/**
 * Sends an event to GTM (dataLayer) and GA4 (gtag). gtag is defined by the inline GA4 snippet before the page
 * hydrates, and queues events until gtag.js arrives. GTM reads earlier dataLayer pushes on its own.
 */
export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined" || !analyticsEnabled) return;
  try {
    if (GTM_ID) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event, ...params });
    }
    if (GA_ID && window.gtag) window.gtag("event", event, params);
  } catch {
    /* never let analytics break the page */
  }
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

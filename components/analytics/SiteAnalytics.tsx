"use client";

import { useEffect, useState, type ComponentType } from "react";
import { GTM_ID, analyticsEnabled, firstPhoneTap, track, type TrackEvent } from "@/lib/analytics";

const INTERACTIONS = ["pointerdown", "keydown", "touchstart", "scroll"] as const;
const TRACKED = new Set<string>(["click_to_call", "audit_cta_click", "generate_lead"]);

/**
 * GTM (when NEXT_PUBLIC_GTM_ID is set) loads on the first interaction so it never costs page speed. GA4 is not loaded
 * here: the inline snippet from Ga4Tag loads it for every visitor (see ga4Snippet in lib/analytics.ts).
 * Clicks are tracked by delegation: every tel: link fires click_to_call and
 * any element with data-track="<event>" fires that event.
 */
type Tags = { GoogleTagManager: ComponentType<{ gtmId: string }> };

export function SiteAnalytics() {
  const [tags, setTags] = useState<Tags | null>(null);

  useEffect(() => {
    if (!GTM_ID) return;
    // The tag components are fetched only now, so pages without a visitor
    // interaction never download them.
    const start = () => {
      for (const e of INTERACTIONS) window.removeEventListener(e, start, { capture: true });
      import("@next/third-parties/google").then((m) => setTags({ GoogleTagManager: m.GoogleTagManager }));
    };
    for (const e of INTERACTIONS) window.addEventListener(e, start, { passive: true, capture: true });
    return () => {
      for (const e of INTERACTIONS) window.removeEventListener(e, start, { capture: true });
    };
  }, []);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a, button, [data-track]");
      if (!el) return;
      const named = el.getAttribute("data-track");
      const href = el.getAttribute("href") ?? "";
      // The conversion TTR OS counts: one per page load, alongside click_to_call.
      if (firstPhoneTap(href)) track("phone_call_click", { page_path: window.location.pathname });
      const event = named && TRACKED.has(named) ? (named as TrackEvent) : href.startsWith("tel:") ? "click_to_call" : null;
      if (!event || event === "generate_lead") return;
      track(event, {
        link_url: href || undefined,
        link_text: ((el as HTMLElement).innerText ?? "").trim().replace(/\s+/g, " ").slice(0, 80) || undefined,
        page_path: window.location.pathname,
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!tags || !GTM_ID) return null;
  return <tags.GoogleTagManager gtmId={GTM_ID} />;
}

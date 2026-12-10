import { ViewTransition, type ReactNode } from "react";
import { getSiteSettings } from "@/lib/content";
import { revealScript } from "@/lib/reveal-script";
import { siteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/JsonLd";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CursorGlow } from "@/components/motion/CursorGlow";
import { AttributionCapture } from "@/components/forms/AttributionCapture";
import { HydrationSignal } from "@/components/motion/HydrationSignal";
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics";
import { analyticsEnabled } from "@/lib/analytics";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const onVercel = !!process.env.VERCEL;

/** Same behaviors as SiteShell, with a slim in-page bar and a minimal footer instead of the site chrome. */
export async function LandingShell({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  return (
    <div className="landing" style={{ "--header-h": "64px" } as React.CSSProperties}>
      <JsonLd data={siteSchema(settings)} />
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-hi px-5 py-3 font-medium text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <LandingHeader phone={settings.phone} phoneHref={settings.phoneHref} />
      <ViewTransition>
        <main id="main" tabIndex={-1} className="page-fade relative outline-none">
          {children}
        </main>
      </ViewTransition>
      <LandingFooter phone={settings.phone} phoneHref={settings.phoneHref} />
      <CursorGlow />
      <SmoothScroll />
      <AttributionCapture />
      <HydrationSignal />
      {analyticsEnabled ? <SiteAnalytics /> : null}
      {onVercel ? (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      ) : null}
      <div aria-hidden="true" className="grain" />
      <script dangerouslySetInnerHTML={{ __html: revealScript }} />
    </div>
  );
}

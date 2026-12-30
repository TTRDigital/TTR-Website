import { GA_ID, ga4Snippet } from "@/lib/analytics";

// GA4 for every visitor, in the page's HTML: gtag and the page view are set up at once, and gtag.js loads on the
// first interaction or shortly after the load event (see ga4Snippet). "off" in NEXT_PUBLIC_GA_ID turns it off.
export function Ga4Tag() {
  const js = ga4Snippet(GA_ID);
  return js ? <script dangerouslySetInnerHTML={{ __html: js }} /> : null;
}

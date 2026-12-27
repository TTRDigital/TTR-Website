/*
 * The studio was filled from the wording in this code (scripts/phase4-migrate.mjs),
 * so it can still hold an earlier version of a line that has since been updated here.
 * Each pair swaps the earlier words for the current ones wherever they come back from
 * the studio. Anything an editor has written in other words is left alone.
 *
 * Changing a line below in the studio, in any other words, takes over at once. When the
 * studio holds the current words, the pair can go; when none is left, so can this file.
 */
export const updatedWording: readonly (readonly [earlier: string, current: string])[] = [
  /* Home page */
  [
    "Google, Maps, ads and AI answers like ChatGPT and Gemini. We put your business in front of people ready to buy, then turn those searches into booked calls.",
    "For dental practices and home service companies: your website, Google, Maps and ads. Start with a free 30-minute call. You leave with a short list of what to fix first, whether or not you hire us.",
  ],
  ["ask ChatGPT, Gemini or Perplexity who to call.", "ask ChatGPT or Gemini who to call."],
  ["Search Everywhere Optimization makes your business the clear, trusted answer in all of them.", "Search Everywhere Optimization helps all of them find and understand your business."],
  ["Monthly checks of where you show up", "Checks of where you show up"],
  ["Real numbers from real clients.", "What you can count on."],
  ["We report on calls, leads and booked jobs, not vanity metrics. Here is some of what that work has produced.", ""],
  ["Most businesses see movement within the first few months, with steadier growth after that.", "SEO usually takes a few months to show movement, and longer to show steady growth."],
  ["so many clients run both while SEO builds", "so some clients run both while SEO builds"],
  [
    "We explain the terms, the length and how to cancel before you sign anything, in plain English. Ask us on your audit call and we will walk you through the options for your situation.",
    "No. Our new agreements run month to month. You can stop with 30 days' written notice.",
  ],
  ["AI tools like ChatGPT, Gemini and Perplexity.", "AI tools like ChatGPT and Gemini."],
  ["home service companies like HVAC, plumbing, roofing and cleaning are our main focus", "home service companies are our main focus"],

  /* Service cards */
  ["Be the business that Google, Google Maps and AI tools like ChatGPT and Gemini recommend.", "Help Google, Maps and AI tools like ChatGPT and Gemini find and understand your business."],
  ["Fast, mobile-friendly websites that look great, rank well and turn visitors into calls.", "Fast, mobile-friendly websites, built for search and made to turn visitors into calls."],

  /* SEO */
  ["Local SEO that gets your business into Google search and the map pack, then turns that traffic into calls.", "Local SEO that works on your place in Google search and the map results, so more people nearby can find and call you."],
  ["Most businesses see movement in the first few months and steadier growth after that.", "Expect a few months before you see movement, and longer for steady growth."],
  ["Many of our clients run", "Some of our clients run"],
  ["Rank for searches like", "Work on your place in searches like"],
  ["Win the map pack in your service area for urgent searches", "Work on your place in the map results for urgent searches"],
  ["Most businesses start to see movement within the first few months, with steadier growth after that.", "SEO usually takes a few months to show movement, and longer to show steady growth."],

  /* Search Everywhere Optimization */
  ["Get found and recommended in Google, Maps, AI Overviews, ChatGPT, Gemini and Perplexity.", "Help Google, Maps, AI Overviews, ChatGPT and Gemini find and understand your business."],
  ["Be the business Google, Maps and AI tools recommend.", "Help Google, Maps and AI tools find and understand your business."],
  ["AI tools like ChatGPT, Gemini, Perplexity and Google's AI Overviews", "AI tools like ChatGPT, Gemini and Google's AI Overviews"],
  ["We ask the major AI tools the questions", "We ask ChatGPT and Google's AI the questions"],
  ["Monthly visibility tracking", "Visibility tracking"],
  ["We re-test your key questions every month and report", "We test your key questions again and report"],
  ["test them in the major AI tools every month and track", "test them in ChatGPT and Google's AI and track"],
  ["We re-check visibility every month and add", "We check visibility again and add"],
  ["the questions your customers ask in the major AI tools", "the questions your customers ask in ChatGPT and Google's AI"],
  ["Google's AI Overviews, ChatGPT, Gemini and Perplexity, plus", "Google's AI Overviews, ChatGPT and Gemini, plus"],
  ["We track progress monthly and start", "We track progress and start"],

  /* Google Ads */
  ["Many clients run both, using ad data", "Some clients run both, using ad data"],

  /* Website design */
  ["so you keep the rankings you have earned", "so Google and your visitors can find the new pages"],
  ["We launch with redirects in place so you keep your rankings, then keep improving.", "We launch with your old pages sent to the new ones, then keep improving."],
  ["Can you redesign my current site without losing rankings?", "Will a new website hurt my Google rankings?"],
  [
    "Yes. We map every old page to its new home and set up redirects, so search engines and visitors land in the right place.",
    "It can, for a while. Google has to read the new site, and some pages may drop before they recover. Before launch we list your old pages and send each one to the closest new page. We can't promise there won't be a dip.",
  ],
  ["You do. The site, its content and its domain belong to your business.", "You do, once it's paid for. That covers the site, its content and its design."],

  /* Home services */
  ["We help HVAC, plumbing, roofing, electrical, landscaping, cleaning and other home service companies get", "We help home service companies get"],
  ["That means winning the map pack, running", "That means working on your place in the map results, running"],
  ["Get named when homeowners ask AI tools who to call for a leak, an outage or a repair.", "Help AI tools understand what you do, for homeowners who ask them about a leak, an outage or a repair."],
  ["An automatic review request, so your rating keeps climbing in the map pack.", "An automatic review request, to help you earn new reviews."],
  [
    "HVAC, plumbing, roofing, electrical, landscaping, cleaning, pest control, pool service, remodeling and similar local service companies.",
    "Local service companies that live on calls and booked jobs. Today that includes a hardscaping company. The same work can fit roofing, HVAC, plumbing, electrical, cleaning and other local trades.",
  ],

  /* Dental */
  ['Rank for "dentist near me" and your key treatments, and win a spot in the map pack.', 'Work on your place in the map results, and in searches like "dentist near me" and your key treatments.'],
  ["Get recommended when patients ask AI tools for a dentist or a specialist nearby.", "Help AI tools understand your practice, for patients who ask them for a dentist or a specialist nearby."],

  /* About */
  ["Since 2015 we have helped local businesses get found online", "We help local businesses get found online"],
  ["helping local businesses grow since 2015 with SEO", "helping local businesses grow with SEO"],
];

/** Swaps the pairs above in every string of a studio result, however deep it sits. */
export function withCurrentWording<T>(value: T): T {
  if (typeof value === "string") {
    return updatedWording.reduce<string>((text, [earlier, current]) => (text.includes(earlier) ? text.replaceAll(earlier, () => current) : text), value) as T;
  }
  if (Array.isArray(value)) return value.map(withCurrentWording) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, withCurrentWording(v)])) as T;
  }
  return value;
}

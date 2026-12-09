import type { Metadata } from "next";
import { ArrowRight, Check, LayoutTemplate, MapPin, Phone, Swords, TrendingUp, BadgeCheck, X } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getHomeContent, getSiteSettings } from "@/lib/content";
import type { Faq } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading, MaskedWords } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GrowthFormLazy } from "@/components/forms/GrowthFormLazy";
import { AiMock, HomepagePreview, MapMock, PortalMock, SearchMock } from "@/components/growth/GrowthVisuals";
import { HeroChannels } from "@/components/growth/HeroChannels";
import { ResultsVideo } from "@/components/home/ResultsVideo";

/*
 * Dentist landing page for the TTR Growth offer (TTR-4012). Not in the
 * sitemap, header or footer until Kia approves the words and design.
 * Copy rules: no em dashes, no top-spot or ranking guarantees, no patient
 * numbers, no day count as a promise ("90 days" only as the average in
 * TIMING), nothing beyond the goal as written below. CORE appears twice (hero
 * and form); "your audit spells out what counts" only in the goal section and
 * the FAQ. The FAQ list feeds both the visible FAQ and its FAQPage schema.
 * Mockups are labelled "Example" and use made-up data, no client names.
 */

export const revalidate = 300;

const PATH = "/dentists/pay-for-results";

// Final terms (Kia's doc rev 21, "Price update", Dec 9 evening): $2,500 a month once the goal is reached,
// nothing owed for the months before, and a 6-month commitment from the first paid month, shown openly.
const MONTHLY = "$2,500";

const CORE = "We do the work until you get the result. Then you pay. Simple as that.";
const TIMING =
  "It might take 1 month or 4. Your audit gives you a timeline for your practice. On average, practices get there in about 90 days.";
const LONGER = "If it takes longer, we keep working. You still pay nothing until we get there.";
const KEYWORDS =
  "Based on your audit, we choose the keywords with real potential for your practice over the next 3 months, and go after those.";
const SPELLS_OUT = "Your audit spells out what counts for your practice.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Dental SEO: 50% More Visibility in Google and AI | TTR Digital Marketing",
    description:
      "For dentists who qualify: organic only, no ads. You pay nothing until we reach the goal: 50% more search visibility in Google and AI, and money keywords on Google's first page.",
    path: PATH,
    ogTitle: "50% more visibility in Google and AI",
    eyebrow: "For dental practices",
  });
}

// "6-month commitment." is kept on one line so the hyphen never breaks on mobile.
const dealStrip: { key: string; text: React.ReactNode }[] = [
  { key: "setup", text: "No setup fee" },
  { key: "site", text: "We build your site" },
  {
    key: "price",
    text: (
      <>
        {MONTHLY} a month, only after your goal is reached. <span className="whitespace-nowrap">6-month commitment.</span>
      </>
    ),
  },
  { key: "leave", text: "Leave anytime before, owe nothing" },
];

const channels = [
  { mock: <SearchMock />, title: "Google search", text: "On page one for the searches your patients make." },
  { mock: <MapMock />, title: "Your Google Business Profile", text: "In the map, where people pick a practice near them." },
  { mock: <AiMock />, title: "AI answers", text: "Named when patients ask ChatGPT, Gemini or Google AI." },
];

const applySteps = [
  { title: "Apply", text: "Your practice, town and main services. About a minute." },
  { title: "We audit", text: "Your location, website, competitors and Business Profile." },
  { title: "You hear back", text: "Within one business day: your audit, a first look at your new homepage, whether you qualify, and the timeline." },
  { title: "We choose your keywords", text: `You sign a service agreement, then we get to work. ${KEYWORDS}` },
];

const timeline = [
  {
    phase: "Week 1",
    steps: [
      { title: "A new website", text: "Clean and fast, live in 7 to 10 days." },
      { title: "The technical side first", text: "Speed, setup, and everything Google needs to read your site." },
    ],
  },
  {
    phase: "Weeks 2+",
    steps: [
      { title: "Content every week", text: "You approve every piece before it goes live." },
      { title: "Building your site's authority", text: "Other trusted sites mention and link to you." },
      { title: "Your Google Business Profile", text: "We optimize it fully and post to it for you." },
    ],
  },
  {
    phase: "Ongoing",
    steps: [
      {
        title: "Your own portal",
        text: "See everything we're doing, every piece of content, and your rankings from your town in Google, the map and AI answers.",
      },
      { title: "Rankings start to climb", text: "As Google picks up the new site, rankings start to climb, step by step." },
      {
        title: "We track what counts",
        text: "Calls and appointment requests from the website, so you see how many visitors turn into calls and bookings.",
      },
    ],
  },
];

const auditItems = [
  { icon: MapPin, title: "Where you rank today", text: "Searched from your town, in Google, the map and AI answers." },
  { icon: TrendingUp, title: "Your Google traffic", text: "Your estimated Google traffic and the searches you show up for." },
  { icon: Swords, title: "Your top local competitors", text: "Who shows up ahead of you, and why." },
  { icon: LayoutTemplate, title: "A first look at your new website", text: "A homepage preview built from your own practice: your logo, your photos, your words." },
  { icon: BadgeCheck, title: "Whether you qualify", text: "And the timeline we're looking at for your practice." },
];

const goalParts = [
  { title: "50% more search visibility", text: "How often you show up in Google and AI, up 50% against your first month." },
  { title: "Money keywords on page one", text: "A few of your money keywords from your audit on Google's first page, searched from your town." },
];

const forYou = [
  "You run a dental practice in the US",
  "You want more patients from Google search, the map and AI answers, without paid ads",
  "You are happy for us to build you a new website",
  "You can give us access to your website and Google Business Profile",
  "You can share real photos of your team and office",
];

const notForYou = [
  "You want paid ads. This offer is organic only",
  "You are not a dental practice. For now it is dentists only",
  "You can't give us access to your Google Business Profile",
  "Our audit says we can't get the result in your town. If so, we tell you straight",
];

const faqs: Faq[] = [
  {
    question: "What counts toward the goal?",
    answer: `Two things: 50% more search visibility in Google and AI than your starting month, and a few of your money keywords on Google's first page, searched from your town. ${SPELLS_OUT}`,
  },
  {
    question: "What does 50% more visibility mean?",
    answer:
      "In your first month we measure how often your practice shows up in Google search, the Google map and AI answers. The goal is 50% more than that. Your portal shows both numbers side by side.",
  },
  {
    question: "Does every practice qualify?",
    answer:
      "No. Every practice applies first. We audit your location, website, competitors and Google Business Profile, then within one business day send you your audit with a first look at your new homepage, whether you qualify and what timeline we're looking at. We only take practices where our audit says we can get the result.",
  },
  { question: "Who chooses the keywords?", answer: `We do. ${KEYWORDS}` },
  { question: "How long does it take?", answer: `${TIMING} Billing starts the month the goal is reached, even if that is month 1.` },
  {
    question: "What do I pay before the goal is reached?",
    answer: `Nothing. There is no setup fee, we build your new website, and there is no monthly fee until your visibility is up 50% and money keywords from your audit reach page one. From that month it is ${MONTHLY} a month, with a 6-month commitment. You never pay for the months before.`,
  },
  {
    question: "Is there a minimum?",
    answer:
      "Yes, a 6-month commitment, counted from your first paid month. Need to leave early? Give us 60 days' written notice and pay for those months. If you leave before 6 paid months, we put your website back the way we got it. After 6 paid months, everything we built is yours.",
  },
  { question: "What if it takes longer?", answer: LONGER },
  { question: "What if I leave before you reach the goal?", answer: "You owe nothing, and we put your website back the way we got it." },
  {
    question: "Do you run ads?",
    answer:
      "No. This offer is organic only: Google search, your Google Business Profile (the map) and AI answers like ChatGPT, Gemini and Google AI. You don't pay for clicks.",
  },
  {
    question: "How do I know it's working?",
    answer:
      "You get your own portal. It shows everything we're doing, every piece of content, your rankings from your town in Google, the map and AI answers, and your visibility against your starting month.",
  },
  {
    question: "Will this bring a set number of new patients?",
    answer:
      "We don't promise a number of new patients. The goal is about where you show up in Google and AI. We do track calls and appointment requests from your website, so you can see them in your portal.",
  },
];

/*
 * "Real results": 2 or 3 cropped screenshots Kia picks from TTR OS, each with a
 * one-line caption. Empty until the build lane sends the files; while empty the
 * block renders nothing. Add entries like
 *   { src: "/growth/result-1.webp", width: 1200, height: 750, alt: "...", caption: "..." }
 * with the image saved under public/growth/.
 */
const realResults: { src: string; width: number; height: number; alt: string; caption: string }[] = [];

/** Marked placeholder for Kia. Not a claim: it shows only what still needs real proof. */
function KiaPlaceholder({ children }: { children: string }) {
  return (
    <span
      className="inline-flex items-center rounded-md border border-dashed border-cyan-400/60 bg-cyan-400/10 px-2 py-0.5 font-mono text-[0.8em] font-medium tracking-tight text-cyan-400"
      title="Placeholder for Kia: replace with real proof before this page goes live"
    >
      {children}
    </span>
  );
}

const hoverCard = "transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-1 hover:border-violet-400/35";

export default async function Page() {
  // The video testimonial and results footnote come from the home page content (Sanity, with the code fallback).
  const [settings, home] = await Promise.all([getSiteSettings(), getHomeContent()]);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Dental marketing", href: "/dental-marketing" },
          { name: "Pay for results", href: PATH },
        ]}
        eyebrow="For dental practices"
        title="50% more visibility in Google and AI."
        lead={<p className="font-display text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-hi sm:text-[1.5rem]">{CORE}</p>}
        intro={<p>Organic only: Google, the map and AI. No ads and no paying for clicks. You see the result before you pay.</p>}
        actions={
          <>
            <Button href="#check" size="lg" magnetic track="audit_cta_click">
              See if you qualify
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Button>
            <Button href={settings.phoneHref} size="lg" variant="secondary">
              <Phone className="h-4 w-4 text-violet-300" strokeWidth={1.5} aria-hidden="true" />
              Call {settings.phone}
            </Button>
          </>
        }
        visual={<HeroChannels />}
      />

      {/* The deal, as a slim strip */}
      <section aria-label="The deal" className="border-y border-line bg-white/[0.02]">
        <ul className="container-page grid grid-cols-2 gap-x-4 gap-y-3 py-5 lg:flex lg:items-center lg:justify-between lg:py-6">
          {dealStrip.map((d) => (
            <li key={d.key} className="flex items-center gap-2.5 text-small font-medium text-hi">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span>{d.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Organic only: three places patients find you */}
      <section aria-labelledby="channels-title" className="section-pad relative overflow-hidden">
        <div aria-hidden="true" className="leak -right-40 top-10 h-[520px] w-[520px] opacity-30" />
        <div className="container-page">
          <SectionHeading
            id="channels-title"
            eyebrow="Organic only"
            title="No ads. No paying for clicks."
            intro="Patients who find you organically, on Google, the map and AI, are the best, highest-quality patients. We show value first: you see the result before you pay."
          />
          <ul className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20">
            {channels.map((c, i) => (
              <li key={c.title} data-reveal style={{ "--i": i } as React.CSSProperties} className={`group/ch flex flex-col rounded-[24px] ${hoverCard}`}>
                <div className="flex-1 [&>div]:h-full">{c.mock}</div>
                <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.015em]">{c.title}</h3>
                <p className="mt-2 text-small text-body">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Apply first: compact row */}
      <section aria-labelledby="apply-title" className="relative border-t border-line py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading
            id="apply-title"
            eyebrow="Why we can't take everyone"
            title="Every practice applies first."
            intro="We only take practices where our audit says we can get the result."
          />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {applySteps.map((s, i) => (
              <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className={`card relative rounded-[20px] p-5 sm:p-6 ${hoverCard}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/50 bg-ink-950 font-display text-micro font-semibold text-lavender-100">
                    {i + 1}
                  </span>
                  <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em]">{s.title}</h3>
                </div>
                <p className="mt-3 text-small text-body">{s.text}</p>
                {i < applySteps.length - 1 ? (
                  <ArrowRight aria-hidden="true" className="absolute -right-3 top-1/2 z-[1] hidden h-5 w-5 -translate-y-1/2 text-violet-300 lg:block" strokeWidth={1.5} />
                ) : null}
              </li>
            ))}
          </ol>

          {/* What's in the free audit */}
          <div className="mt-20 grid gap-12 lg:mt-28 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <h3 data-reveal className="text-h3 font-semibold">What&apos;s in your free audit</h3>
              <ul className="mt-8 space-y-5">
                {auditItems.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] text-violet-300">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-semibold text-hi">{title}</p>
                      <p className="mt-1 text-small text-body">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-7">
              <HomepagePreview />
            </div>
          </div>
        </div>
      </section>

      {/* How we get you there: vertical timeline */}
      <section aria-labelledby="timeline-title" className="section-pad relative overflow-hidden border-t border-line">
        <div aria-hidden="true" className="leak -left-40 top-20 h-[520px] w-[520px] opacity-30" />
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
              <SectionHeading id="timeline-title" eyebrow="How we get you there" title="The work, step by step." />
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <div aria-hidden="true" className="absolute bottom-4 left-[15px] top-2 w-px bg-line-strong">
              <div className="growth-fill h-full w-full bg-gradient-to-b from-violet-300 via-violet-400 to-[#3ddc97] shadow-[0_0_12px_rgb(166_107_255/0.8)]" />
            </div>
            <div className="space-y-12">
              {timeline.map((group) => (
                <div key={group.phase}>
                  <p data-reveal className="relative flex items-center gap-4 pl-0">
                    <span className="relative z-[1] h-[31px] w-[31px] shrink-0 rounded-full border border-violet-400/60 bg-ink-950 shadow-[0_0_0_6px_var(--ink-950),0_0_24px_-4px_rgb(166_107_255/0.8)]">
                      <span className="absolute inset-[9px] rounded-full bg-violet-400" />
                    </span>
                    <span className="text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">{group.phase}</span>
                  </p>
                  <ol className="mt-5 space-y-4 pl-12">
                    {group.steps.map((s, i) => (
                      <li key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties} className={`card rounded-[18px] p-5 sm:p-6 ${hoverCard}`}>
                        <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">{s.title}</h3>
                        <p className="mt-1.5 text-small text-body">{s.text}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
              <div data-reveal className="relative flex items-center gap-4">
                <span className="relative z-[1] flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full bg-[#3ddc97] text-ink-950 shadow-[0_0_0_6px_var(--ink-950),0_0_24px_-4px_rgb(61_220_151/0.8)]">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <p className="font-display text-[1.125rem] font-semibold text-hi sm:text-[1.25rem]">
                  Once your visibility is up 50% and money keywords from your audit reach page one, the monthly fee of {MONTHLY} starts. 6-month commitment starts with your first paid month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The goal, timing and the portal */}
      <section aria-labelledby="measure-title" className="section-pad relative overflow-hidden border-t border-line">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="measure-title" eyebrow="What we measure" title="One clear goal you can check every week." />
            <ul className="mt-10 space-y-4">
              {goalParts.map((g, i) => (
                <li key={g.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3ddc97]/15 text-[#3ddc97]">
                    <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">{g.title}</h3>
                    <p className="mt-1 text-small text-body">{g.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-6 text-small text-body">
              No hidden conditions. {SPELLS_OUT} The goal is not a promise about other searches, or about a number of new patients.
            </p>
            <div data-reveal className="mt-8 rounded-[20px] border border-line p-6">
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em]">How long it takes</h3>
              <p className="mt-2 text-small text-body">
                {TIMING} {LONGER}
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <PortalMock />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="fit-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading id="fit-title" eyebrow="Who it's for" title="Built for dentists, and only where we can win." />
          <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2 lg:gap-5">
            <div data-reveal className="rounded-[20px] border border-violet-400/25 bg-[radial-gradient(100%_100%_at_0%_0%,rgb(110_31_168/0.3),transparent_60%),var(--ink-900)] p-6 sm:p-8">
              <h3 className="text-h3 font-semibold">A good fit if</h3>
              <ul className="mt-6 space-y-4">
                {forYou.map((t) => (
                  <li key={t} className="flex gap-3 text-body">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="card rounded-[20px] p-6 sm:p-8">
              <h3 className="text-h3 font-semibold">Not a fit if</h3>
              <ul className="mt-6 space-y-4">
                {notForYou.map((t) => (
                  <li key={t} className="flex gap-3 text-body">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-meta">
                      <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Proof: stat card slots for Kia. No client names, no numbers until Kia adds real ones. */}
      <section aria-labelledby="proof-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading id="proof-title" eyebrow="Proof" title="What our clients see." />
          {home.results.video ? (
            <div className="mx-auto mt-14 max-w-4xl lg:mt-20">
              <ResultsVideo video={home.results.video} />
            </div>
          ) : null}
          {realResults.length ? (
            <div className="mt-14 lg:mt-20">
              <h3 data-reveal className="text-h3 font-semibold">
                Real results
              </h3>
              <ul className={`mt-8 grid gap-4 lg:gap-5 ${realResults.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                {realResults.map((r, i) => (
                  <li key={r.src} data-reveal style={{ "--i": i } as React.CSSProperties}>
                    <figure className="m-0 overflow-hidden rounded-[20px] border border-line bg-ink-900">
                      {/* eslint-disable-next-line @next/next/no-img-element -- small cropped screenshots, sized and lazy */}
                      <img src={r.src} width={r.width} height={r.height} alt={r.alt} loading="lazy" decoding="async" className="h-auto w-full" />
                      <figcaption className="border-t border-line px-4 py-3 text-small text-body">{r.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <ul className="mt-14 grid gap-4 sm:grid-cols-3 lg:mt-20 lg:gap-5">
            {[0, 1, 2].map((i) => (
              <li key={i} data-reveal style={{ "--i": i } as React.CSSProperties} className={`card rounded-[20px] p-6 sm:p-8 ${hoverCard}`}>
                <p className="font-display text-[2.5rem] font-semibold leading-none text-hi">
                  <KiaPlaceholder>[Kia: add number]</KiaPlaceholder>
                </p>
                <p className="mt-4 text-small text-body">
                  <KiaPlaceholder>[Kia: add proof]</KiaPlaceholder>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-micro text-meta">{home.results.footnote}</p>
        </div>
      </section>

      <FaqSection data={{ eyebrow: "FAQ", heading: "Questions dentists ask about this offer.", items: faqs }} phone={settings.phone} phoneHref={settings.phoneHref} />

      {/* The form */}
      <section id="check" aria-labelledby="check-title" className="section-pad relative scroll-mt-20 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_20%_30%,rgb(110_31_168/0.45),transparent_70%),radial-gradient(40%_50%_at_90%_80%,rgb(166_107_255/0.18),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:radial-gradient(70%_70%_at_30%_40%,#000,transparent)]" />
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="check-title" data-reveal-words className="text-h2 font-semibold">
              <MaskedWords text="See if you qualify." />
            </h2>
            <p data-reveal className="mt-6 font-display text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-hi">
              {CORE}
            </p>
            <ul className="mt-10 space-y-4">
              {[
                "We audit your location, website, competitors and Google Business Profile",
                "We tell you whether you qualify and what timeline we're looking at",
                "A real person gets back to you within one business day",
              ].map((item, i) => (
                <li key={item} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex gap-3 text-body">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
                    <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <div data-reveal className="glass rounded-[28px] p-6 shadow-[0_40px_120px_-50px_rgb(110_31_168/0.9)] sm:p-10">
              <h3 className="font-display text-h3 font-semibold">Apply for a free audit</h3>
              <p className="mt-2 text-small text-meta">Takes about a minute.</p>
              <div className="mt-8">
                <GrowthFormLazy phone={settings.phone} phoneHref={settings.phoneHref} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

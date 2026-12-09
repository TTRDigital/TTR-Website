import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, Check, LayoutTemplate, MapPin, Phone, Search, Sparkles, Swords, TrendingUp, X } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getHomeContent, getSiteSettings } from "@/lib/content";
import type { Faq } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading, MaskedWords } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GrowthFormLazy } from "@/components/forms/GrowthFormLazy";
import { HomepagePreview, PortalMock } from "@/components/growth/GrowthVisuals";
import { VisibilityScroll } from "@/components/growth/VisibilityScroll";
import { HeroChannels } from "@/components/growth/HeroChannels";
import { ResultsVideo } from "@/components/home/ResultsVideo";

/*
 * Dentist landing page for the TTR Growth offer (TTR-4012). Not in the
 * sitemap, header or footer until Kia approves the words and design.
 * Copy rules: no em dashes, no top-spot or ranking guarantees, no patient
 * numbers, no day count or average as a promise (TIMING), no open-ended "we keep working" (CAP sets the 6-month limit), nothing beyond the goal as written below. CORE appears twice (hero
 * and form); "your audit spells out what counts" only in the goal section and
 * the FAQ. The FAQ list feeds both the visible FAQ and its FAQPage schema.
 * Mockups are labelled "Example" and use made-up data, no client names.
 */

export const revalidate = 300;

const PATH = "/dentists/pay-for-results";

// Final terms (Kia's doc rev 21, "Price update", Dec 9 evening; billing start per the agreement): $2,500 a
// month, billed from the 1st of the month after the goal is reached,
// nothing owed for the months before. The commitment and notice terms are covered on the audit call
// and in the service agreement, not on this page (Kia, Dec 9).
const MONTHLY = "$2,500";

const CORE = "We do the work until you get the result. Then you pay. Simple as that.";
// Goal: visibility only (offer doc rev 28, Dec 9). 50% more times shown on Google (Search Console
// impressions plus Business Profile views, search and Maps) over 4 weeks, against the first 4 weeks.
// AI answers are reported, never part of the goal. Keywords are reported, never a condition.
const GOAL_LINE = "50% more visibility: your practice shown more often on Google search and the map, across all your services.";
// The 50% is tied to Google only. AI is shown and reported, never counted or given a number.
const SUPPORT =
  "Your goal: 50% more visibility on Google. You pay only once you reach it. And the same work helps you show up in AI answers like ChatGPT and Google's AI.";
// No day count or average as a claim (Ben, Dec 9). Baseline is weeks 1 to 4, so the first goal check is in weeks 8 and 9.
const TIMING = "Your audit gives you a realistic timeline for your practice. The first goal check is in week 8 and 9.";
const CAP =
  "If we haven't reached your goal within 6 months, either of us can walk away and you owe nothing. Your website goes back the way we got it, unless we both agree to keep going.";
const SPELLS_OUT = "Your audit spells out what counts for your practice.";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Dental SEO: Be Seen on Google and in AI | TTR Digital Marketing",
    description:
      "For dentists who qualify: 50% more visibility on Google search and the map, measured with Google's own numbers. You pay only after your goal is reached. The same work helps you show up in AI answers too.",
    path: PATH,
    ogTitle: "Be seen on Google and in AI",
    eyebrow: "For dental practices",
  });
}

const dealStrip: { key: string; text: React.ReactNode }[] = [
  { key: "setup", text: "No setup fee" },
  { key: "site", text: "We build your site" },
  {
    key: "price",
    text: "Pay only after your goal is reached",
  },
  { key: "leave", text: "Leave anytime before, owe nothing" },
];

const channels = [
  { icon: Search, title: "Google search", text: "Showing up for the searches your patients make." },
  { icon: MapPin, title: "Your Google Business Profile", text: "In the map, where people pick a practice near them." },
  { icon: Sparkles, title: "AI answers", text: "Named when patients ask ChatGPT, Gemini or Google AI." },
];

const applySteps = [
  { title: "Apply", text: "Your practice, town and main services. About a minute." },
  { title: "We audit", text: "Your location, website, competitors and Business Profile." },
  { title: "You hear back", text: "Within one business day: your audit, a first look at your new homepage, whether you qualify, and the timeline." },
  { title: "We get to work", text: "You sign a service agreement, then we work on your whole presence: website, Business Profile and content, across all your services." },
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
      { title: "We keep improving", text: "As Google picks up the new site, we keep improving it every week and you watch your rankings in your portal." },
      {
        title: "We track what counts",
        text: "Calls and appointment requests from the website, so you see how many visitors turn into calls and bookings.",
      },
    ],
  },
];

const included = [
  "A new website, built for you",
  "Hosting and security",
  "Speed and technical SEO",
  "Content every week",
  "Work on your Google rankings",
  "Your Google Business Profile, handled",
  "Building your site's authority",
  "Your own portal, updated every week",
];

const auditItems = [
  { icon: MapPin, title: "Where you rank today", text: "Searched from your town, in Google, the map and AI answers." },
  { icon: TrendingUp, title: "Your Google traffic", text: "Your estimated Google traffic and the searches you show up for." },
  { icon: Swords, title: "Your top local competitors", text: "Who shows up ahead of you, and why." },
  { icon: LayoutTemplate, title: "A first look at your new website", text: "A homepage preview built from your own practice: your logo, your photos, your words." },
  { icon: BadgeCheck, title: "Whether you qualify", text: "And the timeline we're looking at for your practice." },
];

const goalParts = [
  { title: "Measured with Google's own numbers", text: "How many times Google shows your practice in search and on the map, from Search Console and your Business Profile." },
  { title: "Over 4 weeks, against your first 4", text: "50% more than your first 4 weeks, holding in two weekly checks in a row." },
];

const forYou = [
  "You run a dental practice in the US",
  "You want more patients from Google search, the map and AI answers",
  "You are happy for us to build you a new website",
  "You can give us access to your website and Google Business Profile",
  "You can share real photos of your team and office",
];

const notForYou = [
  "You only want paid ads and nothing organic",
  "You are not a dental practice. For now it is dentists only",
  "You can't give us access to your Google Business Profile",
  "We already work with a dental practice in your area",
  "Our audit shows we're not the right match for your area right now",
];

const faqs: Faq[] = [
  {
    question: "What counts toward the goal?",
    answer: `How often Google shows your practice in search and on the map, from Google's own numbers in your portal, compared with your first 4 weeks. When that is 50% higher over 4 weeks, in two weekly checks in a row, you've reached the goal. AI answers are reported too, but they don't count toward the goal. ${SPELLS_OUT}`,
  },
  {
    question: "What does 50% more visibility mean?",
    answer:
      "In your first 4 weeks we measure how often Google shows your practice in search and on the map. The goal is 50% more than that over a 4-week period. Your portal shows both numbers side by side.",
  },
  {
    question: "Does every practice qualify?",
    answer:
      "No. Every practice applies first. We audit your location, website, competitors and Google Business Profile, then within one business day send you your audit with a first look at your new homepage, whether you qualify and what timeline we're looking at. If we're not the right match, we tell you.",
  },
  {
    question: "Why do I have to apply?",
    answer:
      "Because this is a partnership. We only get paid when you get results, so we make sure we're the right match first. And we work with only one dental practice per area, so you're never competing with another of our clients.",
  },
  {
    question: "Do you target specific keywords?",
    answer:
      "No. We optimize your whole presence, so you show up more across all your services. Your audit points out a few of your main money keywords with real potential, and you'll see them in your portal, but your goal is visibility, not a short list of keywords.",
  },
  { question: "How long does it take?", answer: `${TIMING} Billing starts the month after the goal is reached.` },
  {
    question: "What do I pay before the goal is reached?",
    answer: `Nothing. There is no setup fee, we build your new website, and there is no monthly fee until your practice is 50% more visible on Google. Billing starts the month after, at ${MONTHLY} a month. You never pay for the months before.`,
  },
  {
    question: "Is there a contract?",
    answer: "Yes, a simple service agreement. We walk you through every term on your audit call, before anything is signed.",
  },
  { question: "What if it takes longer?", answer: CAP },
  { question: "What if I leave before you reach the goal?", answer: "You owe nothing, and we put your website back the way we got it." },
  {
    question: "Do you run ads?",
    answer:
      "Yes. This offer is organic only, because we believe it's the best long-term marketing for a practice. Google Ads is a separate service you can add on top, with its own price, to bring in more calls while your organic visibility grows. Ask us on your audit call. Ads don't count toward your goal.",
  },
  {
    question: "How do I know it's working?",
    answer:
      "You get your own portal. It shows everything we're doing, every piece of content, your rankings from your town in Google, the map and AI answers, and your visibility against your starting month.",
  },
  {
    question: "Will this bring a set number of new patients?",
    answer:
      "We don't promise a number of new patients. The goal is about how often you show up on Google. We do track calls and appointment requests from your website, so you can see them in your portal.",
  },
];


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
        title="Be seen on Google and in AI."
        titleAccent="More patients calling."
        lead={<p className="text-lead text-body">{SUPPORT}</p>}
        wideVisual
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
            eyebrow="This offer is organic"
            title="Organic first. Ads if you want them."
            intro="Patients who find you organically, on Google, the map and AI, are the best, highest-quality patients, and we believe organic is the best marketing a practice can invest in. That's what this offer is. If you also want ads, we run Google Ads as a separate service you can add on top, to bring in more calls while your organic visibility grows. Just ask us."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
            {channels.map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ "--i": i } as React.CSSProperties} className={`card rounded-[20px] p-6 sm:p-8 ${hoverCard}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] text-violet-300">
                  <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.015em]">{title}</h3>
                <p className="mt-2 text-small text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof: Dr. Adili's video only. Kia's decision: no client results on the public page; he shows them on demo calls. */}
      <section aria-labelledby="proof-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading id="proof-title" eyebrow="Proof" title="What our clients see." />
          {home.results.video ? (
            <div className="mx-auto mt-14 max-w-4xl lg:mt-20">
              <ResultsVideo video={home.results.video} />
            </div>
          ) : null}
          <p data-reveal className="mx-auto mt-10 max-w-4xl text-lead text-body">
            On your audit call we&apos;ll walk you through real rankings from practices like yours.
          </p>
          <p className="mx-auto mt-6 max-w-4xl text-micro text-meta">{home.results.footnote}</p>
        </div>
      </section>

      <VisibilityScroll />

      {/* Apply first: compact row */}
      <section aria-labelledby="apply-title" className="relative border-t border-line py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading
            id="apply-title"
            eyebrow="A partnership"
            title="Every practice applies first."
            intro="This is a partnership, so we make sure we're the right match for each other first. We also work with only one dental practice per area: if we already work with a dentist near you, we can't take you on."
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

      {/* Pricing */}
      <section aria-labelledby="pricing-title" className="section-pad relative overflow-hidden border-t border-line">
        <div aria-hidden="true" className="leak -right-40 top-10 h-[520px] w-[520px] opacity-30" />
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="pricing-title" eyebrow="Pricing" title="One fixed price. No other fees." />
            <div data-reveal className="mt-10">
              <p className="font-display text-[clamp(2.75rem,2rem+3vw,4rem)] font-semibold leading-none tracking-[-0.03em] text-hi">
                {MONTHLY}
                <span className="ml-2 text-[0.4em] font-medium tracking-normal text-meta">a month</span>
              </p>
              <p className="mt-4 text-lead text-body">Starts the month after your goal is reached. Nothing before that: no setup fee, no website fee.</p>
            </div>
            <div data-reveal className="mt-8">
              <Button href="#check" size="lg" magnetic track="audit_cta_click">
                See if you qualify
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div data-reveal className="card rounded-[24px] p-6 sm:p-8">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">Everything included</h3>
              <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-body">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-line pt-4 text-small text-meta">Google Ads is a separate add-on if you want it.</p>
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
              <div className="growth-fill h-full w-full bg-gradient-to-b from-violet-300 via-violet-400 to-violet-300 shadow-[0_0_12px_rgb(166_107_255/0.8)]" />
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
                <span className="relative z-[1] flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full bg-violet-400 text-ink-950 shadow-[0_0_0_6px_var(--ink-950),0_0_24px_-4px_rgb(166_107_255/0.8)]">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <p className="font-display text-[1.125rem] font-semibold text-hi sm:text-[1.25rem]">
                  Once your practice is 50% more visible on Google, the monthly fee of {MONTHLY} starts the month after.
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
            <SectionHeading id="measure-title" eyebrow="What we measure" title="One clear goal you can check every week." intro={GOAL_LINE} />
            <ul className="mt-10 space-y-4">
              {goalParts.map((g, i) => (
                <li key={g.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="flex gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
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
              No hidden conditions. {SPELLS_OUT} AI answers are reported every week but are not part of the goal, and the goal is not a promise about a number of new patients.
            </p>
            <p data-reveal className="mt-6 font-medium text-hi">
              More visibility is how new patients find you. You&apos;ll see every call and appointment request from Google in your portal each week.
            </p>
            <p data-reveal className="mt-6 text-small text-body">
              <span className="font-semibold text-hi">How long it takes: </span>
              {TIMING} {CAP}
            </p>
          </div>
          <div className="lg:col-span-7">
            <PortalMock />
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="fit-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading id="fit-title" eyebrow="Who it's for" title="Built for dentists, one practice per area." />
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

      <FaqSection data={{ eyebrow: "FAQ", heading: "Questions dentists ask about this offer.", items: faqs }} phone={settings.phone} phoneHref={settings.phoneHref} collapsed />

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

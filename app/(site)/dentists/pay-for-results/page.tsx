import type { Metadata } from "next";
import { ArrowRight, Check, MapPin, Phone, Search, Sparkles, X } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/content";
import type { Faq } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { FaqSection } from "@/components/sections/FaqSection";
import { SectionHeading, MaskedWords } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GrowthForm } from "@/components/forms/GrowthForm";

/*
 * Dentist landing page for the TTR Growth offer (TTR-4012). Not in the
 * sitemap, header or footer until Kia approves the words and design.
 * Copy rules: no em dashes, no top-spot or ranking guarantees, no patient
 * numbers, no day count as a promise ("90 days" only as the average in
 * TIMING), nothing beyond the goal as written below. The FAQ list feeds both
 * the visible FAQ and its FAQPage schema, so they always match.
 */

export const revalidate = 300;

const PATH = "/dentists/pay-for-results";

// Final terms (Kia's doc rev 17, confirmed by Ben, Dec 9): $2,000 a month from the month the goal is
// reached, nothing owed for the months before, no minimum on the page.
const MONTHLY = "$2,000";

const CORE = "We do the work until you get the result. Then you pay. Simple as that.";
const TIMING =
  "It might take 1 month or 4. Your audit gives you a timeline for your practice. On average, practices get there in about 90 days.";
const LONGER = "If it takes longer, we keep working. You still pay nothing until we get there.";
const KEYWORDS =
  "Based on your audit, we choose the keywords with real potential for your practice over the next 3 months, and go after those.";
const FEE_STARTS = `The monthly fee of ${MONTHLY} starts once your visibility is up 50% and money keywords from your audit reach page one. Your audit spells out what counts for your practice.`;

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

const deal = [
  { label: "Setup fee", value: "None" },
  { label: "New website", value: "We build it" },
  { label: "Before the goal", value: "You pay nothing" },
  { label: "Monthly fee", value: `${MONTHLY}, once visibility is up 50% and money keywords reach page one` },
  { label: "Takes longer?", value: "We keep working. You still pay nothing" },
  { label: "Leave before the goal?", value: "You owe nothing" },
];

const channels = [
  { icon: Search, title: "Google search", text: "Your practice on page one for the local searches your patients make." },
  { icon: MapPin, title: "Your Google Business Profile", text: "The map: the top 3 practices people see when they search near them." },
  { icon: Sparkles, title: "AI answers", text: "ChatGPT, Gemini and Google AI naming your practice when patients ask." },
];

const applySteps = [
  { title: "Apply", text: "Tell us your practice, your town and your main services. It takes about a minute." },
  {
    title: "We audit your practice",
    text: "Your location, your website, your competitors and your Google Business Profile, searched from your town.",
  },
  {
    title: "You hear if you qualify",
    text: "Within one business day you get your audit, whether you qualify, and the timeline we're looking at for your practice.",
  },
  {
    title: "We choose your keywords",
    text: `${KEYWORDS} We also record your starting visibility.`,
  },
];

const timeline = [
  { title: "A new website", text: "Clean and fast, live in 7 to 10 days." },
  { title: "The technical side first", text: "Speed, setup, and everything Google needs to read your site." },
  { title: "Then content every week", text: "You approve every piece before it goes live." },
  { title: "Building your site's authority", text: "Other trusted sites mention and link to you." },
  { title: "Your Google Business Profile", text: "We optimize it fully and post to it for you." },
  {
    title: "Your own portal",
    text: "See everything we're doing, every piece of content, and your rankings from your town in Google, the map and AI answers.",
  },
  { title: "Rankings start to climb", text: "As Google picks up the new site, rankings start to climb, step by step." },
  {
    title: "We track what counts",
    text: "Calls and appointment requests from the website, so you see how many visitors turn into calls and bookings.",
  },
];

const goal = [
  { title: "50% more search visibility", text: "How often you show up in Google and AI, up 50% against the month you started." },
  { title: "Money keywords on page one", text: "A few of your money keywords from your audit on Google's first page." },
  { title: "Searched from your town", text: "We check from your practice's own town, because that is where your patients search." },
  { title: "Written in your audit", text: "Your audit spells out what counts for your practice, so you know exactly when billing starts." },
];

const forYou = [
  "You run a dental practice in the US",
  "You want more patients to find you in Google search, the Google map and AI answers, without paid ads",
  "You are happy for us to build you a new website",
  "You can give us access to your website and your Google Business Profile",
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
    answer:
      "Two things: 50% more search visibility in Google and AI than your starting month, and a few of your money keywords on Google's first page, searched from your town. Your audit spells out what counts for your practice before we start.",
  },
  {
    question: "What does 50% more visibility mean?",
    answer:
      "In your first month we measure how often your practice shows up in Google search, the Google map and AI answers. The goal is 50% more than that. Your portal shows both numbers side by side.",
  },
  {
    question: "Does every practice qualify?",
    answer:
      "No. Every practice applies first. We audit your location, website, competitors and Google Business Profile, then tell you whether you qualify and what timeline we're looking at. We only take practices where our audit says we can get the result.",
  },
  {
    question: "Who chooses the keywords?",
    answer: `We do. ${KEYWORDS}`,
  },
  {
    question: "How long does it take?",
    answer: `${TIMING} Billing starts the month the goal is reached, even if that is month 1.`,
  },
  {
    question: "What do I pay before the goal is reached?",
    answer: `Nothing. There is no setup fee, we build your new website, and there is no monthly fee until your visibility is up 50% and money keywords from your audit reach page one. From that month it is ${MONTHLY} a month. You never pay for the months before.`,
  },
  {
    question: "What if it takes longer?",
    answer: LONGER,
  },
  {
    question: "What if I leave before you reach the goal?",
    answer: "You owe nothing.",
  },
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

export default async function Page() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        breadcrumbs={[
          { name: "Dental marketing", href: "/dental-marketing" },
          { name: "Pay for results", href: PATH },
        ]}
        eyebrow="For dental practices"
        title="50% more visibility in Google and AI."
        intro={
          <>
            <p className="font-display text-[1.375rem] font-semibold leading-snug tracking-[-0.015em] text-hi">{CORE}</p>
            <p className="mt-4">
              Organic only: Google, the map and AI. No ads and no paying for clicks. We show value first, so you see the result before you pay.
            </p>
            <p className="mt-4">No setup fee, and we build your new website. {FEE_STARTS}</p>
          </>
        }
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
        visual={
          <div className="glass rounded-[28px] p-6 shadow-[0_40px_120px_-50px_rgb(110_31_168/0.9)] sm:p-8">
            <p className="text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">The deal</p>
            <dl className="mt-5 divide-y divide-line">
              {deal.map((d) => (
                <div key={d.label} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="shrink-0 text-small text-meta">{d.label}</dt>
                  <dd className="font-display text-[1.0625rem] font-semibold text-hi sm:text-right">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      {/* The three things we handle */}
      <section aria-labelledby="channels-title" className="relative border-t border-line py-16 lg:py-24">
        <div className="container-page">
          <SectionHeading
            id="channels-title"
            eyebrow="Organic only"
            title="No ads. No paying for clicks."
            intro="Patients who find you organically, on Google, the map and AI, are the best, highest-quality patients. We show value first: you see the result before you pay."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16 lg:gap-5">
            {channels.map(({ icon: Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ "--i": i } as React.CSSProperties} className="card rounded-[20px] p-6 sm:p-8">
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

      <Process
        data={{
          eyebrow: "How it starts",
          heading: "Every practice applies first.",
          intro: "We don't take everybody. Your free audit tells us both whether we can get you the result and how long it should take.",
          steps: applySteps,
        }}
      />

      {/* How we get you there */}
      <section aria-labelledby="timeline-title" className="section-pad relative overflow-hidden border-t border-line">
        <div aria-hidden="true" className="leak -right-40 top-10 h-[520px] w-[520px] opacity-30" />
        <div className="container-page">
          <SectionHeading id="timeline-title" eyebrow="How we get you there" title="The work, step by step." intro={CORE} />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
            {timeline.map((t, i) => (
              <li key={t.title} data-reveal style={{ "--i": i % 4 } as React.CSSProperties} className="card rounded-[20px] p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-400/50 bg-ink-950 font-display text-small font-semibold text-lavender-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-[1.125rem] font-semibold tracking-[-0.015em]">{t.title}</h3>
                <p className="mt-2 text-small text-body">{t.text}</p>
              </li>
            ))}
          </ol>
          <p data-reveal className="mt-8 rounded-[20px] border border-violet-400/25 bg-[radial-gradient(100%_100%_at_0%_0%,rgb(110_31_168/0.3),transparent_60%),var(--ink-900)] p-6 font-display text-[1.25rem] font-semibold text-hi sm:p-8">
            Once your visibility is up 50% and money keywords from your audit reach page one, the monthly fee starts.
          </p>
        </div>
      </section>

      {/* What we measure */}
      <section aria-labelledby="measure-title" className="section-pad relative overflow-hidden border-t border-line">
        <div aria-hidden="true" className="leak -left-40 top-10 h-[520px] w-[520px] opacity-30" />
        <div className="container-page">
          <SectionHeading
            id="measure-title"
            eyebrow="What we measure"
            title="One clear goal you can check every week."
            intro="50% more search visibility in Google and AI, and a few of your money keywords on Google's first page. No hidden conditions: your audit spells out what counts."
          />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
            {goal.map((g, i) => (
              <li key={g.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="card rounded-[20px] p-6 sm:p-8">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
                  <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-[1.25rem] font-semibold tracking-[-0.015em]">{g.title}</h3>
                <p className="mt-2 text-small text-body">{g.text}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-5">
            <div className="rounded-[20px] border border-line p-6 sm:p-8">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">How long it takes</h3>
              <p className="mt-4 text-small text-body">
                {TIMING} {LONGER}
              </p>
            </div>
            <div className="rounded-[20px] border border-line p-6 sm:p-8">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">What the goal does not cover</h3>
              <p className="mt-4 text-small text-body">
                The goal is about your visibility and the money keywords in your audit only. It is not a promise about other searches, or about a number of new patients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section aria-labelledby="fit-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading
            id="fit-title"
            eyebrow="Why we can't take everyone"
            title="Built for dentists, and only where we can win."
            intro="We only take practices where our audit says we can get the result. Some towns and searches are too crowded, and we would rather tell you than take your time."
          />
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

      {/* Proof: placeholders for Kia. No client names, no numbers until Kia adds real ones. */}
      <section aria-labelledby="proof-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <SectionHeading id="proof-title" eyebrow="Proof" title="What our clients see." />
          <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2 lg:gap-5">
            {[0, 1].map((i) => (
              <div key={i} data-reveal style={{ "--i": i } as React.CSSProperties} className="card rounded-[20px] p-8">
                <p className="text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">Client result</p>
                <p className="mt-4 text-lead text-hi">
                  <KiaPlaceholder>[Kia: add proof]</KiaPlaceholder>
                </p>
              </div>
            ))}
          </div>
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
            <p data-reveal className="mt-6 text-lead text-body">
              Every practice applies first. We don&apos;t take everybody, only practices where our audit says we can get the result.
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
                <GrowthForm phone={settings.phone} phoneHref={settings.phoneHref} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

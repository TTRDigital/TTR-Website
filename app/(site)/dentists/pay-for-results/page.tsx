import type { Metadata } from "next";
import { ArrowRight, Check, Phone, X } from "lucide-react";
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
 * numbers, nothing beyond the goal as written below. The FAQ list feeds both
 * the visible FAQ and its FAQPage schema, so they always match.
 */

export const revalidate = 300;

const PATH = "/dentists/pay-for-results";

// Monthly fee, in one place. Final terms (Kia's doc rev 17, confirmed by Ben, Dec 9): $2,000 a month from the
// month the goal is reached, nothing owed for the months before, no minimum on the page.
const MONTHLY = "$2,000";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Dental SEO: 50% More Visibility in Google and AI | TTR Digital Marketing",
    description:
      "For dentists: you pay nothing until we reach the goal. 50% more visibility in Google and AI, and 5 of your 10 local keywords on page one, the map's top 3 or in AI answers.",
    path: PATH,
    ogTitle: "50% more visibility in Google and AI",
    eyebrow: "For dental practices",
  });
}

const deal = [
  { label: "Setup fee", value: "None" },
  { label: "New website", value: "We build it" },
  { label: "Before the goal", value: "You pay nothing" },
  { label: "Monthly fee", value: `${MONTHLY}, from the month the goal is reached` },
  { label: "Takes longer?", value: "We keep working. You still pay nothing" },
  { label: "Leave before the goal?", value: "You owe nothing" },
];

const steps = [
  {
    title: "Free check",
    text: "Tell us your practice and town. We look at where you show up today in Google and AI answers, searched from your town, and whether we can win there.",
  },
  {
    title: "We pick 10 keywords together",
    text: "Local searches your patients make, like a service plus your town. You agree to all 10, and we record your starting visibility.",
  },
  {
    title: "We build your new site",
    text: "No setup fee. Work on Google search, the Google map and AI answers starts right away.",
  },
  {
    title: "Weekly proof in your portal",
    text: "See where each keyword sits in Google and AI answers from your town, and your visibility against your first month.",
  },
  {
    title: "You pay once the goal is reached",
    text: `${MONTHLY} a month starts the month we reach the goal, which can be month 1. Most practices should get there within 90 days.`,
  },
];

const goal = [
  { title: "5 of your 10 keywords", text: "The 10 local keywords we agree on together at the start." },
  {
    title: "On page one, in the map's top 3 or in AI answers",
    text: "One of the top 10 Google results, a top 3 spot in the Google map, or named in ChatGPT, Gemini or Google's AI answers.",
  },
  { title: "Searched from your town", text: "We check from your practice's own town, because that is where your patients search." },
  { title: "And 50% more visibility", text: "How often you show up in Google and AI, up 50% against the month you started." },
];

const forYou = [
  "You run a dental practice in the US",
  "You want more patients to find you on Google, the Google map and AI answers, without paid ads",
  "You are happy for us to build you a new website",
  "You can give us access to your website and your Google Business Profile",
  "You can share real photos of your team and office",
];

const notForYou = [
  "You want paid ads. This offer is organic only",
  "You are not a dental practice. For now it is dentists only",
  "You can't give us access to your Google Business Profile",
  "Our free check says we can't reach the goal in your town. We only offer it where the check says we can win, and if yours is not one of them, we tell you",
];

const faqs: Faq[] = [
  {
    question: "What counts toward the goal?",
    answer:
      "Two things, and both must be true. First, 5 of your 10 agreed keywords are on Google's page one, in the Google map's top 3, or named in AI answers like ChatGPT, Gemini and Google's AI, searched from your town. Second, your visibility in Google and AI is up 50% against your starting month.",
  },
  {
    question: "What does 50% more visibility mean?",
    answer:
      "In your first month we measure how often your practice shows up in Google search, the Google map and AI answers. The goal is 50% more than that. Your portal shows both numbers side by side.",
  },
  {
    question: "Who picks the 10 keywords?",
    answer:
      "We do it together. Our free check suggests local searches we can win in Google and AI answers, like a service plus your town, and you agree to the final 10 before we start.",
  },
  {
    question: "How long does it take?",
    answer:
      "There is no waiting period. Most practices should get there within 90 days, and some sooner. Billing starts the month the goal is reached, even if that is month 1.",
  },
  {
    question: "What do I pay before the goal is reached?",
    answer: `Nothing. There is no setup fee, we build your new website, and there is no monthly fee until the goal is reached. From that month it is ${MONTHLY} a month. You never pay for the months before.`,
  },
  {
    question: "What if it takes longer than 90 days?",
    answer: "If it takes longer, we keep working. You still pay nothing until we get there.",
  },
  {
    question: "What if I leave before you reach the goal?",
    answer: "You owe nothing.",
  },
  {
    question: "Do you run ads?",
    answer: "No. This offer is organic only: Google search, the Google map and AI answers like ChatGPT and Gemini. No paid ads.",
  },
  {
    question: "How do I know it's working?",
    answer:
      "You get a login to your own portal. Every week it shows where each of your 10 keywords sits in Google and AI answers from your town, and your visibility against your starting month.",
  },
  {
    question: "Will this bring a set number of new patients?",
    answer:
      "We don't promise a number of new patients. The goal is about where you show up in Google and AI, and you can check it in your portal every week.",
  },
  {
    question: "Why can't every practice get this offer?",
    answer:
      "Some towns and searches are too crowded to win. We only offer it where our free check says we can reach the goal. If your market is not one of them, we tell you.",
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
          <p>
            You pay nothing until we get you there. No setup fee, and we build your new website. The monthly fee of {MONTHLY} starts only
            once 5 of your 10 chosen keywords are on Google&apos;s page one, in the map&apos;s top 3 or named in AI answers, searched from your town.
          </p>
        }
        actions={
          <>
            <Button href="#check" size="lg" magnetic track="audit_cta_click">
              Check where I stand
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
                  <dt className="text-small text-meta">{d.label}</dt>
                  <dd className="font-display text-[1.0625rem] font-semibold text-hi sm:text-right">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <Process
        data={{
          eyebrow: "How it works",
          heading: "Five steps, and you only pay at the last one.",
          intro: "Google search, the Google map and AI answers. No paid ads.",
          steps,
        }}
      />

      {/* What we measure */}
      <section aria-labelledby="measure-title" className="section-pad relative overflow-hidden border-t border-line">
        <div aria-hidden="true" className="leak -left-40 top-10 h-[520px] w-[520px] opacity-30" />
        <div className="container-page">
          <SectionHeading
            id="measure-title"
            eyebrow="What we measure"
            title="One clear goal you can check every week."
            intro="The goal has two parts: your keywords and your visibility. The monthly fee starts only when both are true."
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
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">No waiting period</h3>
              <p className="mt-4 text-small text-body">
                Billing starts the month the goal is reached, which can be month 1. Most practices should get there within 90 days. If
                it takes longer, we keep working. You still pay nothing until we get there.
              </p>
            </div>
            <div className="rounded-[20px] border border-line p-6 sm:p-8">
              <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em]">What the goal does not cover</h3>
              <p className="mt-4 text-small text-body">
                The goal is about your 10 agreed keywords and your visibility only. It is not a promise about other searches, or about a number of new patients.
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
            eyebrow="Who it's for"
            title="Built for dentists, and only where we can win."
            intro="We only offer this where our free check says we can reach the goal in your town."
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
              <MaskedWords text="See where you stand from your town." />
            </h2>
            <p data-reveal className="mt-6 text-lead text-body">
              Tell us about your practice. We run the free check and get back to you within one business day.
            </p>
            <ul className="mt-10 space-y-4">
              {[
                "We look at where you show up today, searched from your town",
                "We tell you honestly whether we can reach the goal in your market",
                "A real person gets back to you, no pressure",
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
              <h3 className="font-display text-h3 font-semibold">Get your free check</h3>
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

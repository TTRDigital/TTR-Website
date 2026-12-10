"use client";

/*
 * "How we do it" on the dentist Growth page: one tab per channel (Google Maps,
 * Google Search, AI answers). Each tab opens a panel with that channel's
 * mockup and three phases joined by a line. Kia's text, used as written: the
 * only timeline is the website's 7 to 10 days; no promises; "mentions" means real mentions, never fake reviews.
 * Real tabs (tablist / tab / tabpanel) with arrow keys, Home and End.
 * Tab ids (how-maps, how-search, how-ai) stay linkable.
 */
import { useRef, useState } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import { ChatAnswer, ExampleChip, GoogleFrame, MapPack, SlidingResults } from "@/components/growth/RealMocks";

type Phase = { name: string; text: string };

const CHANNELS: { id: string; Icon: typeof MapPin; title: string; short: string; sub: string; phases: [Phase, Phase, Phase] }[] = [
  {
    id: "how-maps",
    Icon: MapPin,
    title: "Google Maps",
    short: "Maps",
    sub: "Business Profile",
    phases: [
      {
        name: "Foundation",
        text: "We set up and clean up your profile so it's 100% complete: services, products, hours, photos, everything. We list your practice correctly on the directories that matter, so Google trusts your details. We measure your map rankings across your area so we know where you start.",
      },
      {
        name: "Grow",
        text: "Posts planned 60 days ahead and approved by you. Fresh photos of your own practice every week. We draft replies to your reviews. Your part: ask happy patients for reviews. We make it easy.",
      },
      {
        name: "Ongoing",
        text: "Links from other sites that make your practice stronger. We track your map rankings every week and keep working where you're weakest.",
      },
    ],
  },
  {
    id: "how-search",
    Icon: Search,
    title: "Google Search",
    short: "Search",
    sub: "your website",
    phases: [
      {
        name: "Foundation",
        text: "A new website, live in 7 to 10 days: fast, clean and secure, built in modern code, not WordPress. The same kind of technology behind apps like Airbnb and DoorDash. Behind the scenes: structured data (schema), sitemaps, speed, and no technical problems, so Google can read and understand every page.",
      },
      {
        name: "Grow",
        text: "Content every week, unique to your practice and written from what you tell us, not generic articles.",
      },
      {
        name: "Ongoing",
        text: "Link building from trusted sites, and cleaning up bad links that hold you back. Weekly checks, and we keep improving your pages.",
      },
    ],
  },
  {
    id: "how-ai",
    Icon: Sparkles,
    title: "AI answers",
    short: "AI answers",
    sub: "ChatGPT, Claude, Gemini, Google's AI",
    phases: [
      {
        name: "Foundation",
        text: "Most of it is the same as good SEO. The rest is how your site is built and structured, so AI tools can read it and pick it up.",
      },
      {
        name: "Grow",
        text: "People ask AI full questions: “Who's the best implant dentist near me?” “My tooth is cracked, where should I go?” We write your content to answer those questions in plain, conversational language.",
      },
      {
        name: "Ongoing",
        text: "Getting mentioned. AI trusts businesses that people talk about. We work on real mentions of your practice in places people trust: local news and PR, community and dental sites, and online conversations. We track when AI tools mention you, every week.",
      },
    ],
  },
];

function Visual({ id }: { id: string }) {
  if (id === "how-maps") return <MapPack />;
  if (id === "how-search")
    return (
      <GoogleFrame query="dentist near me">
        <SlidingResults youPos={1} visible={3} rowH={86} />
      </GoogleFrame>
    );
  return <ChatAnswer />;
}

export function HowWeDoIt() {
  const [tab, setTab] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const n = (i + CHANNELS.length) % CHANNELS.length;
    setTab(n);
    tabsRef.current[n]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => select(tab + 1),
      ArrowDown: () => select(tab + 1),
      ArrowLeft: () => select(tab - 1),
      ArrowUp: () => select(tab - 1),
      Home: () => select(0),
      End: () => select(CHANNELS.length - 1),
    };
    const fn = keys[e.key];
    if (fn) {
      e.preventDefault();
      fn();
    }
  };

  return (
    <section id="how-we-do-it" aria-labelledby="how-title" className="section-pad relative overflow-hidden border-t border-line">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2.5 text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_2px_rgb(166_107_255/0.7)]" />
            How we do it
          </p>
          <h2 id="how-title" className="mt-5 text-h2 font-semibold">
            Our secret sauce, laid out.
          </h2>
          <p className="mt-6 text-lead text-body">Dentists ask us how it works. Here it is: three places patients find you, and what we do in each.</p>
        </div>

        <div data-reveal className="mt-10 lg:mt-14">
          <div
            role="tablist"
            aria-label="Where patients find you"
            onKeyDown={onKey}
            className="grid grid-cols-3 gap-1.5 rounded-2xl border border-line bg-white/[0.02] p-1.5 lg:gap-2"
          >
            {CHANNELS.map(({ id, Icon, title, short, sub }, i) => {
              const on = tab === i;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    tabsRef.current[i] = el;
                  }}
                  id={id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls={`${id}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(i)}
                  className={`flex min-h-12 min-w-0 items-center justify-center gap-1.5 rounded-xl px-1 text-[0.8125rem] font-medium sm:gap-2 sm:px-2 sm:text-small transition-colors duration-300 lg:justify-start lg:gap-3 lg:px-5 lg:py-3 lg:text-left ${
                    on ? "bg-violet-400/15 text-hi ring-1 ring-violet-400/40" : "text-body hover:bg-white/[0.04] hover:text-hi"
                  }`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${on ? "text-violet-300" : "text-meta"}`} strokeWidth={1.75} aria-hidden="true" />
                  <span className="whitespace-nowrap lg:hidden">{short}</span>
                  <span className="hidden lg:block">
                    <span className="block text-[1rem] font-semibold">{title}</span>
                    <span className="block text-micro font-normal text-meta">{sub}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {CHANNELS.map(({ id, title, sub, phases }, i) => (
            <div
              key={id}
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={id}
              tabIndex={0}
              hidden={tab !== i}
              className="card mt-4 rounded-[24px] p-4 outline-none focus-visible:ring-2 focus-visible:ring-violet-300 sm:p-6 lg:mt-5 lg:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
                <div className="min-w-0">
                  <div className="overflow-hidden rounded-2xl border border-[#ebebeb] bg-white">
                    <Visual id={id} />
                    <div className="flex justify-end border-t border-[#ebebeb] bg-white px-3 py-1.5">
                      <ExampleChip />
                    </div>
                  </div>
                </div>

                <div className="min-w-0">
                  <h3 className="text-[1.25rem] font-semibold tracking-[-0.015em] lg:text-[1.5rem]">
                    {title} <span className="font-normal text-meta">({sub})</span>
                  </h3>
                  <ol className="relative mt-6 space-y-6">
                    <span aria-hidden="true" className="absolute bottom-3 left-[15px] top-3 w-px bg-gradient-to-b from-violet-400/70 via-violet-400/40 to-violet-400/10" />
                    {phases.map((ph, p) => (
                      <li key={ph.name} className="relative flex gap-4">
                        <span className="relative z-[1] flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-400/50 bg-ink-950 font-display text-micro font-semibold text-lavender-100">
                          {p + 1}
                        </span>
                        <div className="min-w-0 pt-1">
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small font-semibold text-hi">
                            <span className="text-micro font-medium uppercase tracking-[0.16em] text-lavender-200">Phase {p + 1}</span>
                            {ph.name}
                            {p === 2 ? (
                              <span className="rounded-full border border-violet-400/40 bg-violet-400/10 px-2 py-0.5 text-micro font-medium text-lavender-100">every week</span>
                            ) : null}
                          </p>
                          <p className="mt-1.5 text-small text-body">{ph.text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-10 max-w-3xl text-body">
          Our AI-powered system does the heavy lifting, so our team moves faster and your work gets done sooner. Every piece of content is still specific to you.
        </p>
      </div>
    </section>
  );
}

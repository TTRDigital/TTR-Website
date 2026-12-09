"use client";

/*
 * "How we do it" on the dentist Growth page: three places patients find a
 * practice and what TTR does in each, then three phases. Kia's text, used as
 * written. Three columns on desktop (always open); on phones each column is an
 * accordion (the first starts open). Headings carry ids so they can be linked.
 * No promise words; "mentions" means real mentions, never fake reviews.
 */
import { useState } from "react";
import { ChevronDown, MapPin, Search, Sparkles } from "lucide-react";

const COLUMNS = [
  {
    id: "how-maps",
    Icon: MapPin,
    title: "Google Maps",
    sub: "Your Business Profile",
    items: [
      "We set up and clean up your profile so it's 100% complete: services, products, hours, photos, everything.",
      "We keep your photo portfolio fresh with your own new photos every week.",
      "Regular posts, planned ahead and approved by you.",
      "We draft replies to your reviews.",
      "Citations: we list your practice correctly on the directories that matter, so Google trusts your details.",
      "Links from other sites that make your practice stronger.",
      "Your part: ask happy patients for reviews. We make it easy.",
      "We track your map rankings from across your area every week, so you see it grow.",
    ],
  },
  {
    id: "how-search",
    Icon: Search,
    title: "Google Search",
    sub: "Your website",
    items: [
      "A new website that's fast, clean and secure, built in modern code, not WordPress. The same kind of technology behind apps like Airbnb and DoorDash.",
      "No technical problems: Google can read and understand every page.",
      "Behind the scenes: structured data (schema), sitemaps, speed and the rest of the technical work.",
      "Content every week, unique to your practice and written from what you tell us, not generic articles.",
      "Link building: links from trusted sites, and cleaning up bad links that hold you back.",
    ],
  },
  {
    id: "how-ai",
    Icon: Sparkles,
    title: "AI answers",
    sub: "ChatGPT, Claude, Gemini, Google's AI",
    items: [
      "People ask AI full questions: “Who's the best implant dentist near me?” “My tooth is cracked, where should I go?” We write your content to answer those questions in plain, conversational language.",
      "Most of it is the same as good SEO. The rest is how your site is built and structured, so AI tools can read it and pick it up.",
      "Getting mentioned: AI trusts businesses that people talk about. We work on real mentions of your practice in places people trust (local news and PR, community and dental sites, and online conversations).",
      "We track when AI tools mention you, every week.",
    ],
  },
];

const PHASES = [
  { title: "Set up and clean up", text: "New website (live in 7 to 10 days), profile cleanup, bad links cleaned, citations fixed, tracking set up." },
  { title: "Build", text: "Weekly content, links, citations, posts and photos, AI-ready pages." },
  { title: "Grow", text: "We watch the numbers every week and keep pushing what works, toward your goal and beyond." },
];

export function HowWeDoIt() {
  const [open, setOpen] = useState(0);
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

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {COLUMNS.map(({ id, Icon, title, sub, items }, i) => {
            const isOpen = open === i;
            return (
              <article key={id} data-reveal style={{ "--i": i } as React.CSSProperties} className="card rounded-[20px] p-5 sm:p-7">
                <h3 id={id} className="m-0 scroll-mt-28">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-list`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-4 text-left lg:pointer-events-none lg:cursor-default"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] text-violet-300">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[1.25rem] font-semibold tracking-[-0.015em] text-hi">{title}</span>
                      <span className="block text-small font-normal text-meta">{sub}</span>
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-meta transition-transform duration-300 lg:hidden ${isOpen ? "rotate-180" : ""}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <ul id={`${id}-list`} className={`mt-6 space-y-3.5 ${isOpen ? "block" : "hidden"} lg:block`}>
                  {items.map((t) => (
                    <li key={t} className="flex gap-3 text-small text-body">
                      <span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {PHASES.map((ph, i) => (
            <li key={ph.title} data-reveal style={{ "--i": i } as React.CSSProperties} className="relative rounded-[20px] border border-line p-5 sm:p-6">
              <p className="text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">Phase {i + 1}</p>
              <h3 className="mt-2 text-[1.125rem] font-semibold tracking-[-0.015em]">{ph.title}</h3>
              <p className="mt-1.5 text-small text-body">{ph.text}</p>
            </li>
          ))}
        </ol>

        <p data-reveal className="mt-10 max-w-3xl text-body">
          Our AI-powered system does the heavy lifting, so our team moves faster and your work gets done sooner. Every piece of content is still specific to you.
        </p>
      </div>
    </section>
  );
}

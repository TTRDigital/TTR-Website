/* Visuals for the dentist Growth page (/dentists/pay-for-results). Decorative
   only: hidden from assistive tech, labelled "Example", made-up data, no client
   names, no positions or ranks. Server-rendered HTML and SVG; they animate once
   on reveal with the site's existing mock-* classes and the grid-dot rule in
   globals.css, and show their final state with reduced motion or no script. */
import type { ReactNode } from "react";
import { MapPin, Search, Star } from "lucide-react";
import { GridDots } from "@/components/growth/GridDots";

function ExampleTag() {
  return <span className="shrink-0 rounded-full border border-line-strong px-2 py-0.5 text-[0.6875rem] text-meta">Example</span>;
}

function Frame({ title, aside, children, className = "" }: { title: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" data-reveal data-anim className={`mock glass rounded-[24px] p-4 sm:p-5 ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400 shadow-[0_0_10px_2px_rgb(166_107_255/0.7)]" />
          <span className="truncate text-micro font-medium text-hi">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          {aside}
          <ExampleTag />
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

/* ---------- Hero: 9x9 map grid around the practice, red to green ---------- */

const RED = "#ff6b81";
const AMBER = "#ffb86b";
const GREEN = "#3ddc97";

export function MapGridVisual() {
  return (
    <Frame title="The map around your practice">
      <div className="relative mx-auto aspect-square w-full max-w-[22rem] rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_50%,rgb(110_31_168/0.25),transparent_70%),var(--ink-950)] p-3 sm:p-4">
        {/* faint street lines */}
        <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:22%_22%]" />
        <GridDots />
        <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-[85%] items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-white shadow-[0_0_30px_-2px_rgb(166_107_255/0.9)]">
          <MapPin className="h-4 w-4" strokeWidth={2} />
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[0.6875rem] text-meta">
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: RED }} /> Not showing
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: AMBER }} /> Close
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: GREEN }} /> Showing
          </span>
        </span>
        <span className="flex items-center gap-2">
          Searched from your town
          <span className="mock-dot whitespace-nowrap rounded-full bg-[#3ddc97]/15 px-2 py-0.5 font-semibold text-[#3ddc97]">+50% visibility</span>
        </span>
      </div>
    </Frame>
  );
}

/* ---------- Organic band: Google results, map, AI answer ---------- */

export function SearchMock() {
  return (
    <Frame title="Google search">
      <div className="flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-3 py-2 text-small text-hi">
        <Search className="h-4 w-4 text-meta" strokeWidth={1.5} />
        <span className="truncate">dental implants near me</span>
      </div>
      <ul className="mt-3 space-y-2">
        <li className="mock-row rounded-xl border border-violet-400/50 bg-violet-400/10 px-3 py-2.5" style={{ "--r": 0 } as React.CSSProperties}>
          <span className="block text-[0.6875rem] text-lavender-200">yourpractice.com</span>
          <span className="block text-small font-medium text-hi">Dental Implants in Your Town | Your Practice</span>
        </li>
        {[1, 2].map((r) => (
          <li key={r} className="mock-row rounded-xl border border-line px-3 py-2.5" style={{ "--r": r } as React.CSSProperties}>
            <span className="block h-2 w-20 rounded-full bg-white/10" />
            <span className="mt-2 block h-2.5 w-40 max-w-full rounded-full bg-white/[0.07]" />
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function MapMock() {
  return (
    <Frame title="Google map">
      <div className="relative h-28 overflow-hidden rounded-xl border border-line bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:28px_28px]">
        <span className="absolute left-[18%] top-[30%] h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="absolute left-[72%] top-[58%] h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="absolute left-[46%] top-[22%] flex h-8 w-8 items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-white shadow-[0_0_24px_-2px_rgb(166_107_255/0.9)]">
          <MapPin className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className="anim-pulse absolute left-[46%] top-[22%] h-8 w-8 rounded-full border border-violet-300/60" />
      </div>
      <div className="mock-row mt-3 rounded-xl border border-violet-400/50 bg-violet-400/10 px-3 py-2.5" style={{ "--r": 0 } as React.CSSProperties}>
        <span className="block text-small font-medium text-hi">Your Practice</span>
        <span className="mt-1 flex items-center gap-1 text-[0.6875rem] text-lavender-200">
          {[0, 1, 2, 3, 4].map((s) => (
            <Star key={s} className="h-3 w-3 fill-current" strokeWidth={0} />
          ))}
          <span className="ml-1">Open today · Directions</span>
        </span>
      </div>
    </Frame>
  );
}

export function AiMock() {
  return (
    <Frame title="AI answers">
      <p className="mock-row ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-white/[0.07] px-3.5 py-2.5 text-small text-hi" style={{ "--r": 0 } as React.CSSProperties}>
        Who&apos;s a good dentist for implants near me?
      </p>
      <div className="mock-row mt-3 rounded-2xl rounded-bl-md border border-line bg-ink-950/70 p-3.5" style={{ "--r": 1 } as React.CSSProperties}>
        <p className="text-small text-body">
          A well-reviewed option close to you is <span className="font-medium text-hi">Your Practice</span>. They offer implants and same-week consults.
        </p>
        <div className="mt-3 flex gap-1.5">
          {["ChatGPT", "Gemini", "Google AI"].map((t) => (
            <span key={t} className="rounded-full border border-line px-2 py-0.5 text-[0.6875rem] text-meta">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Goal section: the portal, example data ---------- */

const portalKeywords: [string, boolean][] = [
  ["dental implants in your town", true],
  ["invisalign in your town", true],
  ["emergency dentist in your town", true],
  ["teeth whitening in your town", false],
];

export function PortalMock() {
  // Semicircle gauge. Track is the full arc; the value arc stops at 75% of it.
  const arc = "M20 110 A90 90 0 0 1 200 110";
  return (
    <Frame title="Your portal" className="w-full">
      <div className="grid gap-5 sm:grid-cols-2 sm:items-center">
        <div className="relative mx-auto w-full max-w-[15rem]">
          <svg viewBox="0 0 220 124" className="h-auto w-full overflow-visible">
            <defs>
              <linearGradient id="gw-gauge" x1="0" x2="1">
                <stop offset="0" stopColor="#6e1fa8" />
                <stop offset="1" stopColor="#3ddc97" />
              </linearGradient>
            </defs>
            <path d={arc} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="14" strokeLinecap="round" />
            <path className="mock-draw" d="M20 110 A90 90 0 0 1 173.6 46.4" fill="none" stroke="url(#gw-gauge)" strokeWidth="14" strokeLinecap="round" pathLength={1} />
          </svg>
          <div className="absolute inset-x-0 bottom-0 text-center">
            <p className="font-display text-[2rem] font-semibold leading-none text-hi">+50%</p>
            <p className="mt-1 text-[0.6875rem] text-meta">Visibility vs. your first month</p>
          </div>
        </div>
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-meta">Money keywords</p>
          <ul className="mt-2 space-y-2">
            {portalKeywords.map(([k, on], i) => (
              <li
                key={k}
                className="mock-row flex items-center justify-between gap-2 rounded-lg border border-line bg-white/[0.02] px-3 py-2"
                style={{ "--r": i } as React.CSSProperties}
              >
                <span className="truncate text-micro text-body">{k}</span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[0.6875rem] font-medium ${
                    on ? "bg-[#3ddc97]/15 text-[#3ddc97]" : "bg-violet-400/15 text-lavender-200"
                  }`}
                >
                  {on ? "Page one" : "Climbing"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[0.6875rem] text-meta">
        <MapPin className="h-3.5 w-3.5 text-violet-300" strokeWidth={1.5} />
        Searched from: your town
      </div>
    </Frame>
  );
}

/* ---------- Audit: a first look at the new homepage (CSS only, no images) ---------- */

export function HomepagePreview() {
  return (
    <div aria-hidden="true" data-reveal className="mock overflow-hidden rounded-[20px] border border-line-strong bg-ink-900 shadow-[0_40px_120px_-50px_rgb(110_31_168/0.9)]">
      {/* browser chrome */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-full bg-white/[0.06] px-3 py-1 text-[0.6875rem] text-meta">yourpractice.com</span>
        <span className="hidden shrink-0 rounded-full border border-line-strong px-2 py-0.5 text-[0.6875rem] text-meta sm:inline">Example</span>
      </div>
      {/* the page: a generic, clean dental homepage */}
      <div className="bg-[#f7fbfb] p-4 text-[#0f2a2e] sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-[0.8125rem] font-semibold">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0e9f8e] text-[0.625rem] font-bold text-white">YP</span>
            Your Practice
          </span>
          <span className="hidden items-center gap-3 sm:flex">
            <span className="h-1.5 w-10 rounded-full bg-[#0f2a2e]/15" />
            <span className="h-1.5 w-10 rounded-full bg-[#0f2a2e]/15" />
            <span className="h-1.5 w-10 rounded-full bg-[#0f2a2e]/15" />
          </span>
          <span className="rounded-full bg-[#0e9f8e] px-3 py-1 text-[0.6875rem] font-medium text-white">Book a visit</span>
        </div>
        <div className="mt-4 grid grid-cols-5 items-center gap-3">
          <div className="col-span-3">
            <p className="mock-row text-[1.0625rem] font-semibold leading-tight sm:text-[1.25rem]" style={{ "--r": 0 } as React.CSSProperties}>
              Gentle, modern dental care in Your Town
            </p>
            <span className="mock-row mt-2 block h-1.5 w-[90%] rounded-full bg-[#0f2a2e]/15" style={{ "--r": 1 } as React.CSSProperties} />
            <span className="mock-row mt-1.5 block h-1.5 w-[70%] rounded-full bg-[#0f2a2e]/15" style={{ "--r": 1 } as React.CSSProperties} />
            <span className="mock-row mt-3 inline-block rounded-full bg-[#0f2a2e] px-3 py-1 text-[0.6875rem] font-medium text-white" style={{ "--r": 2 } as React.CSSProperties}>
              Call today
            </span>
          </div>
          {/* "your photo": an abstract placeholder drawn in CSS */}
          <div className="col-span-2 aspect-[4/5] rounded-xl sm:aspect-square bg-[radial-gradient(circle_at_50%_38%,#ffffff_0_16%,transparent_17%),radial-gradient(ellipse_at_50%_100%,#ffffff_0_38%,transparent_39%),linear-gradient(160deg,#9fe3d8,#0e9f8e)] shadow-inner" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["Implants", "Invisalign", "Cleanings"].map((t, i) => (
            <span key={t} className="mock-row rounded-lg border border-[#0f2a2e]/10 bg-white px-2 py-2 text-center text-[0.6875rem] font-medium" style={{ "--r": 3 + i } as React.CSSProperties}>
              {t}
            </span>
          ))}
        </div>
      </div>
      <p className="border-t border-line px-4 py-2.5 text-[0.6875rem] text-meta">Example: your new homepage preview</p>
    </div>
  );
}

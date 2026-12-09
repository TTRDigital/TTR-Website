/* Visuals for the dentist Growth page (/dentists/pay-for-results). Decorative
   only: hidden from assistive tech, labelled "Example", made-up data, no client
   names, no positions or ranks. Server-rendered HTML and SVG; they animate once
   on reveal with the site's existing mock-* classes and the grid-dot rule in
   globals.css, and show their final state with reduced motion or no script. */
import type { ReactNode } from "react";
import { MapPin } from "lucide-react";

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

/* ---------- Goal section: the portal, example data ---------- */

const portalKeywords: [string, boolean][] = [
  ["dental implants in your town", true],
  ["invisalign in your town", true],
  ["emergency dentist in your town", true],
  ["teeth whitening in your town", false],
];

// Example weekly calls and appointment requests from Google, for the portal card (made-up numbers).
const portalLeads = [3, 4, 4, 6, 7, 9];
// Example: was the practice named in AI answers that week (no numbers).
const portalAi = [false, false, true, true, true, true];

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
                <stop offset="1" stopColor="#ddc8ff" />
              </linearGradient>
            </defs>
            <path d={arc} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="14" strokeLinecap="round" />
            <path className="mock-draw" d="M20 110 A90 90 0 0 1 173.6 46.4" fill="none" stroke="url(#gw-gauge)" strokeWidth="14" strokeLinecap="round" pathLength={1} />
          </svg>
          <p className="absolute inset-x-0 top-[52%] text-center font-display text-[2rem] font-semibold leading-none text-hi">+50%</p>
          <p className="mt-2 text-center text-[0.6875rem] text-meta">Visibility on Google vs. your first 4 weeks</p>
        </div>
        <div>
          <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-meta">Rankings we report</p>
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
                    on ? "bg-violet-400/25 text-lavender-100" : "bg-white/[0.06] text-meta"
                  }`}
                >
                  {on ? "Page one" : "Improving"}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {/* Weekly leads: reported, not part of the goal. Example numbers only. */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-meta">Patient calls and requests from Google</p>
          <span className="shrink-0 text-[0.6875rem] text-meta">Weekly</span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-2 sm:gap-3">
          {portalLeads.map((n, i) => (
            <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[0.6875rem] text-body">{n}</span>
              <span
                className="block w-full rounded-t-md bg-gradient-to-t from-brand-600 to-violet-300"
                style={{ height: `${(n / Math.max(...portalLeads)) * 70}%` }}
              />
              <span className="text-[0.625rem] text-meta">W{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
      {/* AI mentions: reported weekly, never part of the goal and never given a number. */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-meta">Mentioned in AI answers</p>
          <span className="shrink-0 text-[0.6875rem] text-meta">Weekly</span>
        </div>
        <ul className="mt-3 grid grid-cols-6 gap-2 sm:gap-3">
          {portalAi.map((on, i) => (
            <li key={i} className="flex flex-col items-center gap-1">
              <span
                className={`flex h-7 w-full items-center justify-center rounded-md text-[0.6875rem] font-medium ${
                  on ? "bg-violet-400/25 text-lavender-100" : "bg-white/[0.05] text-meta"
                }`}
              >
                {on ? "Yes" : "Not yet"}
              </span>
              <span className="text-[0.625rem] text-meta">W{i + 1}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[0.6875rem] text-meta">ChatGPT, Gemini and Google AI. Reported, not part of the goal.</p>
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

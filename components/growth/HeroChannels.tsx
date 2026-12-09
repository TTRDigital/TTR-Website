"use client";

/*
 * Hero card for the dentist Growth page: "Where patients find you", with
 * three tabs (Google search, Google Maps, AI answers) that cycle every 4 s.
 * Hover, focus or a tap pauses the cycle; with prefers-reduced-motion there is
 * no auto-cycle and the climb shows its end state. Made-up example data only:
 * generic practice names, no real clients or competitors, no logos. All three
 * panels share one grid cell, so switching tabs never changes the card height.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import { GridDots } from "@/components/growth/GridDots";

const TABS = [
  { key: "search", label: "Google search", short: "Search", Icon: Search },
  { key: "maps", label: "Google Maps", short: "Maps", Icon: MapPin },
  { key: "ai", label: "AI answers", short: "AI answers", Icon: Sparkles },
] as const;

const OTHERS = ["Smile Dental", "Bright Family Dentistry", "Oak Street Dental", "Town Center Dental", "Gentle Care Dental", "Main Street Smiles", "Lakeside Dental"];
const ROW = 30; // px per result row

const RED = "#ff6b81";
const AMBER = "#ffb86b";
const GREEN = "#3ddc97";

const REDUCED = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}

function SearchPanel({ active, reduced }: { active: boolean; reduced: boolean }) {
  // "Your practice" climbs from result 8 to result 2 each time the tab opens
  // (the parent remounts this panel when the tab changes, so it starts at 8).
  const [climbed, setClimbed] = useState(false);
  useEffect(() => {
    if (!active || reduced) return;
    const t = window.setTimeout(() => setClimbed(true), 450);
    return () => window.clearTimeout(t);
  }, [active, reduced]);
  const pos = reduced || climbed ? 2 : 8;
  const top = (p: number) => ({ transform: `translate3d(0, ${(p - 1) * ROW}px, 0)` });
  return (
    <div>
      <div className="flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-3 py-2 text-small text-hi">
        <Search className="h-4 w-4 shrink-0 text-meta" strokeWidth={1.5} aria-hidden="true" />
        <span className="truncate">dental implants in your town</span>
      </div>
      <div className="mt-3 flex gap-2">
        <ol className="w-5 shrink-0 text-right text-[0.6875rem] text-meta" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <li key={i} className="flex items-center justify-end" style={{ height: ROW }}>
              {i + 1}
            </li>
          ))}
        </ol>
        <div className="relative flex-1" style={{ height: ROW * 8 }}>
          {OTHERS.map((name, i) => {
            const p = i < pos - 1 ? i + 1 : i + 2;
            return (
              <div
                key={name}
                className="absolute inset-x-0 top-0 flex items-center px-1 transition-transform duration-700 ease-out-expo motion-reduce:transition-none"
                style={{ ...top(p), height: ROW }}
              >
                <span className="truncate text-micro text-meta">{name}</span>
              </div>
            );
          })}
          <div
            className="absolute inset-x-0 top-0 z-[1] flex items-center transition-transform duration-1000 ease-out-expo motion-reduce:transition-none"
            style={{ ...top(pos), height: ROW }}
          >
            <span className="flex w-full items-center justify-between gap-2 rounded-lg border border-violet-400/50 bg-violet-400/15 px-2 py-1">
              <span className="truncate text-micro font-medium text-hi">Your practice</span>
              <span
                className={`shrink-0 rounded-full bg-[#3ddc97]/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-[#3ddc97] transition-opacity duration-500 ${
                  pos <= 3 ? "opacity-100" : "opacity-0"
                }`}
              >
                Page one
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MapsPanel() {
  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[17rem] rounded-2xl border border-line bg-[radial-gradient(circle_at_50%_50%,rgb(110_31_168/0.25),transparent_70%),var(--ink-950)] p-3">
        <div className="absolute inset-0 rounded-2xl bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:22%_22%]" />
        <GridDots />
        <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-[85%] items-center justify-center rounded-full bg-[image:var(--grad-brand)] text-white shadow-[0_0_30px_-2px_rgb(166_107_255/0.9)]">
          <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-3 flex justify-center gap-3 text-[0.6875rem] text-meta">
        {[
          [RED, "Not showing"],
          [AMBER, "Close"],
          [GREEN, "Showing"],
        ].map(([c, t]) => (
          <span key={t} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: c }} /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function AiPanel() {
  return (
    <div>
      <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-white/[0.07] px-3.5 py-2.5 text-small text-hi">
        Who&apos;s the best dentist for implants near me?
      </p>
      <div className="mt-3 flex gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-300">
          <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="rounded-2xl rounded-tl-md border border-line bg-ink-950/70 p-3.5">
          <p className="text-small text-body">
            <span className="font-medium text-hi">Your practice</span> is a strong choice close to you. Patients mention gentle care and
            same-week implant consults.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#3ddc97]/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-[#3ddc97]">Cited</span>
            <span className="text-[0.6875rem] text-meta">yourpractice.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroChannels() {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(() => setTab((i) => (i + 1) % TABS.length), 4000);
    return () => window.clearInterval(t);
  }, [reduced, paused]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
    setTab(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <div
      data-reveal
      data-anim
      className="mock glass rounded-[24px] p-4 sm:p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onPointerDown={() => setPaused(true)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400 shadow-[0_0_10px_2px_rgb(166_107_255/0.7)]" />
          <span className="truncate text-micro font-medium text-hi">Where patients find you</span>
        </div>
        <span className="shrink-0 rounded-full border border-line-strong px-2 py-0.5 text-[0.6875rem] text-meta">Example</span>
      </div>

      <div role="tablist" aria-label="Where patients find you (example)" className="mt-4 grid grid-cols-3 gap-1 rounded-full border border-line bg-white/[0.03] p-1">
        {TABS.map(({ key, label, short, Icon }, i) => (
          <button
            key={key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`hc-tab-${key}`}
            aria-selected={tab === i}
            aria-controls={`hc-panel-${key}`}
            tabIndex={tab === i ? 0 : -1}
            onClick={() => {
              setTab(i);
              setPaused(true);
            }}
            onKeyDown={(e) => onKey(e, i)}
            className={`flex min-h-9 items-center justify-center gap-1.5 rounded-full px-2 text-[0.75rem] font-medium transition-colors duration-300 ${
              tab === i ? "bg-violet-400/20 text-hi" : "text-meta hover:text-hi"
            }`}
          >
            <Icon className="hidden h-3.5 w-3.5 sm:block" strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate sm:hidden">{short}</span>
            <span className="hidden truncate sm:inline">{label}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 grid">
        {TABS.map(({ key }, i) => (
          <div
            key={key}
            id={`hc-panel-${key}`}
            role="tabpanel"
            aria-labelledby={`hc-tab-${key}`}
            inert={tab !== i}
            className={`col-start-1 row-start-1 transition-opacity duration-500 motion-reduce:transition-none ${tab === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {key === "search" ? <SearchPanel key={tab === i ? "on" : "off"} active={tab === i} reduced={reduced} /> : key === "maps" ? <MapsPanel /> : <AiPanel />}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-line pt-3">
        <span className="shrink-0 text-[0.6875rem] text-meta">Visibility</span>
        <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.08]" aria-hidden="true">
          <span className="growth-meter absolute inset-y-0 left-0 w-[75%] rounded-full bg-gradient-to-r from-brand-600 to-[#3ddc97]" />
        </span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-[#3ddc97]/15 px-2 py-0.5 text-[0.6875rem] font-semibold text-[#3ddc97]">+50% visibility</span>
      </div>
      <p className="mt-2 text-[0.6875rem] text-meta">Google search · Map</p>
    </div>
  );
}

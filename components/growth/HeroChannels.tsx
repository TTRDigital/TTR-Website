"use client";

/*
 * Hero card for the dentist Growth page: "Where patients find you". Three
 * tabs (Google search, Google Maps, AI answers) showing light, realistic
 * example mockups (components/growth/RealMocks.tsx). Cycles about every 5 s;
 * hover, focus or a tap pauses it. On the search tab the query is typed and
 * "Your Practice" slides up into view. With prefers-reduced-motion there is no
 * cycling or typing and every panel shows its end state. All panels share one
 * grid cell, so switching never changes the card height.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MapPin, Search, Sparkles } from "lucide-react";
import { ChatAnswer, ExampleChip, GoogleFrame, MapPack, SlidingResults } from "@/components/growth/RealMocks";

const TABS = [
  { key: "search", label: "Google search", short: "Search", Icon: Search },
  { key: "maps", label: "Google Maps", short: "Maps", Icon: MapPin },
  { key: "ai", label: "AI answers", short: "AI answers", Icon: Sparkles },
] as const;

const QUERY = "dentist near me";
const ROW = 86;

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
  // Remounted each time the tab opens (key in the parent), so it starts empty.
  const [typed, setTyped] = useState(0);
  const [climbed, setClimbed] = useState(false);
  useEffect(() => {
    if (!active || reduced) return;
    const timers: number[] = [];
    for (let i = 1; i <= QUERY.length; i++) timers.push(window.setTimeout(() => setTyped(i), 250 + i * 55));
    timers.push(window.setTimeout(() => setClimbed(true), 250 + QUERY.length * 55 + 450));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [active, reduced]);
  const done = reduced || climbed;
  const shown = reduced ? QUERY : QUERY.slice(0, typed);
  return (
    <GoogleFrame query={shown} caret={!reduced && typed < QUERY.length}>
      <div className="h-2" />
      <SlidingResults youPos={done ? 2 : 6} visible={4} rowH={ROW} />
    </GoogleFrame>
  );
}

export function HeroChannels() {
  const reduced = useReducedMotion();
  const [tab, setTab] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setInterval(() => setTab((i) => (i + 1) % TABS.length), 5000);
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
      data-anim
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onPointerDown={() => setPaused(true)}
    >
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_40%,rgb(166_107_255/0.35),transparent_70%)] blur-2xl" />
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-micro font-medium text-hi">Where patients find you</p>
        <span className="rounded-full border border-line-strong px-2 py-0.5 text-[0.6875rem] text-meta">Example</span>
      </div>

      <div role="tablist" aria-label="Where patients find you (example)" className="grid grid-cols-3 gap-1 rounded-full border border-line bg-white/[0.04] p-1">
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
              tab === i ? "bg-violet-400/25 text-hi" : "text-meta hover:text-hi"
            }`}
          >
            <Icon className="hidden h-3.5 w-3.5 sm:block" strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate sm:hidden">{short}</span>
            <span className="hidden truncate sm:inline">{label}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-3 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.04)]">
        <div className="grid">
          {TABS.map(({ key }, i) => (
            <div
              key={key}
              id={`hc-panel-${key}`}
              role="tabpanel"
              aria-labelledby={`hc-tab-${key}`}
              inert={tab !== i}
              className={`col-start-1 row-start-1 bg-white transition-opacity duration-500 motion-reduce:transition-none ${tab === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              {key === "search" ? <SearchPanel key={tab === i ? "on" : "off"} active={tab === i} reduced={reduced} /> : key === "maps" ? <MapPack /> : <ChatAnswer />}
            </div>
          ))}
        </div>
        <div className="flex justify-end border-t border-[#ebebeb] bg-white px-3 py-1.5"><ExampleChip /></div>
      </div>
    </div>
  );
}

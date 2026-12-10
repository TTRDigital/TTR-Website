"use client";

/*
 * Scroll moment for the dentist Growth page: the same Google results page,
 * with "Your Practice" moving from page 3 into the top 3 as the visitor
 * scrolls through the section. An illustration labelled Example, not a
 * forecast. With prefers-reduced-motion it shows a static before and after.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ExampleChip, GoogleFrame, OTHERS, SlidingResults } from "@/components/growth/RealMocks";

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

// Stages: rank on the results pages as the section scrolls by.
const STAGES = [
  { from: 0, rank: 23, label: "Before" },
  { from: 0.3, rank: 14, label: "" },
  { from: 0.55, rank: 4, label: "" },
  { from: 0.78, rank: 2, label: "After" },
];
const ROW = 86;
const VISIBLE = 4;

function stageAt(p: number) {
  let s = STAGES[0];
  for (const st of STAGES) if (p >= st.from) s = st;
  return s;
}

function Page({ rank, query }: { rank: number; query: string }) {
  const page = Math.ceil(rank / 10);
  const idx = rank - (page - 1) * 10;
  // Different fictional practices on each results page.
  const others = OTHERS.map((_, i) => OTHERS[(i + page * 3) % OTHERS.length]).map((r) => ({ ...r, key: `${r.key}-${page}` }));
  return (
    <GoogleFrame
      query={query}
      right={
        <span className="hidden shrink-0 rounded-full bg-[#f1f3f4] px-2.5 py-1 text-[0.6875rem] font-medium text-[#3c4043] sm:inline">Page {page}</span>
      }
    >
      <p className="px-3 pt-2 text-[0.6875rem] text-[#70757a] sm:hidden" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        Page {page}
      </p>
      <div className="h-2" />
      <SlidingResults youPos={idx} visible={VISIBLE} rowH={ROW} others={others} />
    </GoogleFrame>
  );
}

export function VisibilityScroll() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const total = Math.max(1, r.height - window.innerHeight);
        setP(Math.min(1, Math.max(0, -r.top / total)));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [reduced]);

  const query = "dentist near me";
  const stage = stageAt(p);
  const page = Math.ceil(stage.rank / 10);
  const status = page > 1 ? `Your Practice is on page ${page}` : stage.rank <= 3 ? "Your Practice is in the top 3" : "Your Practice is on page one";

  const intro = (
    <>
      <div className="hidden items-center gap-3 lg:flex">
        <p className="inline-flex items-center gap-2.5 text-micro font-medium uppercase tracking-[0.18em] text-lavender-200">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_12px_2px_rgb(166_107_255/0.7)]" />
          What more visibility looks like
        </p>
      </div>
      <h2 id="scroll-title" className="text-h2 font-semibold lg:mt-5">
        One search, before and after.
      </h2>
      <p className="mt-4 text-body lg:mt-6 lg:text-lead">
        An illustration, not a forecast.
        <span className="hidden lg:inline"> Your audit shows where your practice starts, and your portal shows every change, week by week.</span>
      </p>
    </>
  );

  if (reduced) {
    return (
      <section aria-labelledby="scroll-title" className="section-pad relative border-t border-line">
        <div className="container-page">
          <div className="max-w-3xl">{intro}</div>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[
              { label: "Before", rank: 23 },
              { label: "After", rank: 2 },
            ].map((s) => (
              <figure key={s.label} className="m-0">
                <figcaption className="mb-3 text-small font-medium text-hi">{s.label}</figcaption>
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white">
                  <Page rank={s.rank} query={query} />
                  <div className="flex justify-end border-t border-[#ebebeb] bg-white px-3 py-1.5"><ExampleChip /></div>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="scroll-title" className="relative border-t border-line">
      <div ref={ref} className="relative h-[230vh]">
        <div className="sticky top-[calc(var(--header-h)+4px)] flex min-h-[calc(100svh-var(--header-h)-16px)] items-start py-4 lg:items-center lg:py-8">
          <div className="container-page grid w-full gap-5 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              {intro}
              <ol className="mt-8 hidden space-y-3 lg:block">
                {["Page 3", "Page 2", "Page one", "Top 3"].map((t, i) => {
                  const on = STAGES.indexOf(stage) === i;
                  return (
                    <li key={t} className={`flex items-center gap-3 text-small transition-colors duration-300 ${on ? "text-hi" : "text-meta"}`}>
                      <span className={`h-2 w-2 rounded-full transition-colors duration-300 ${on ? "bg-violet-400 shadow-[0_0_10px_2px_rgb(166_107_255/0.7)]" : "bg-white/15"}`} />
                      {t}
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="lg:col-span-7">
              <p aria-live="polite" className="mb-3 hidden text-small font-medium text-hi lg:block">
                {status}
              </p>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8)]">
                <Page rank={stage.rank} query={query} />
                  <div className="flex justify-end border-t border-[#ebebeb] bg-white px-3 py-1.5"><ExampleChip /></div>
              </div>
              <div aria-hidden="true" className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-violet-400 transition-[width] duration-200" style={{ width: `${Math.round(p * 100)}%` }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


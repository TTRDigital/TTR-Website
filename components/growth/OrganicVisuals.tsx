import { MapPin, Search, Sparkles } from "lucide-react";
import { ExampleChip } from "@/components/growth/RealMocks";

/*
 * Organic band visuals: CSS/SVG only, no JS and no images.
 * Loops run only while the [data-anim] scope is on screen ([data-playing]),
 * pause on card hover, and show their end state with reduced motion
 * (base styles are the end state; keyframes start from the "before" state).
 */

const SANS = "Arial, Helvetica, sans-serif";

/** Google search: three results, Your Practice slides up to the top. */
export function SearchMini() {
  const rows = [
    { key: "a", name: "Main Street Smiles", cls: "ov-s-a" },
    { key: "b", name: "Town Center Dental", cls: "ov-s-b" },
    { key: "you", name: "Your Practice", cls: "ov-s-you", you: true },
  ];
  return (
    <div className="ov-mini" style={{ fontFamily: SANS }}>
      <div className="flex items-center gap-1.5 rounded-full border border-[#dfe1e5] px-2.5 py-1 text-[0.625rem] text-[#202124]">
        <Search
          className="h-3 w-3 text-[#5f6368]"
          strokeWidth={2}
          aria-hidden="true"
        />
        dentist near me
      </div>
      <div className="relative mt-2 h-[84px]">
        {rows.map((r) => (
          <div
            key={r.key}
            className={`ov-a ${r.cls} absolute inset-x-0 top-0 flex h-[28px] items-center gap-2 rounded-md px-2 ${r.you ? "z-10 bg-[#f3ecff] ring-2 ring-[#a66bff]" : ""}`}
          >
            <span
              className={`h-3.5 w-3.5 shrink-0 rounded-full ${r.you ? "bg-[#6e1fa8]" : "bg-[#e8eaed]"}`}
            />
            <span
              className={`truncate text-[0.6875rem] ${r.you ? "font-bold text-[#6e1fa8]" : "text-[#1a0dab]"}`}
            >
              {r.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MiniPin({
  you = false,
  cls,
  style,
}: {
  you?: boolean;
  cls: string;
  style: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 34"
      className={`ov-a ${cls} absolute ${you ? "h-6 w-[17px]" : "h-[18px] w-[13px]"}`}
      style={style}
      aria-hidden="true"
    >
      <path
        fill={you ? "#6e1fa8" : "#ea4335"}
        d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 34 12 34s12-13.5 12-22.3C24 5.2 18.6 0 12 0"
      />
      <circle cx="12" cy="12" r="4.5" fill="#fff" />
    </svg>
  );
}

/** Business Profile: a tiny map, pins drop in, then a 4.9 star card. */
export function MapMini() {
  return (
    <div
      className="ov-mini relative overflow-hidden !p-0"
      style={{ fontFamily: SANS }}
    >
      <svg
        viewBox="0 0 240 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="240" height="120" fill="#eef0f3" />
        <path
          d="M0 78 C60 70 110 92 240 64"
          stroke="#fff"
          strokeWidth="7"
          fill="none"
        />
        <path d="M84 0 L104 120" stroke="#fff" strokeWidth="5" fill="none" />
        <path
          d="M170 0 C160 40 190 80 176 120"
          stroke="#fde293"
          strokeWidth="4"
          fill="none"
        />
        <rect x="18" y="14" width="44" height="30" rx="4" fill="#d7ecd9" />
      </svg>
      <MiniPin cls="ov-pin1" style={{ left: "22%", top: "40%" }} />
      <MiniPin cls="ov-pin2" style={{ left: "72%", top: "22%" }} />
      <MiniPin you cls="ov-pin3" style={{ left: "50%", top: "26%" }} />
      <div className="ov-a ov-card absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 shadow-[0_2px_8px_rgb(0_0_0/0.12)] ring-2 ring-[#a66bff]">
        <span className="truncate text-[0.6875rem] font-bold text-[#202124]">
          Your Practice
        </span>
        <span className="flex shrink-0 items-center gap-1 text-[0.6875rem] text-[#202124]">
          4.9 <span className="text-[#fbbc04]">★★★★★</span>
        </span>
      </div>
    </div>
  );
}

/** AI answers: a chat bubble typing the practice name, with a cursor. */
export function AiMini() {
  return (
    <div
      className="ov-mini flex flex-col justify-center gap-2"
      style={{ fontFamily: SANS }}
    >
      <div className="ml-auto rounded-2xl rounded-br-md bg-[#f4f4f4] px-2.5 py-1.5 text-[0.625rem] text-[#0d0d0d]">
        Good dentist near me?
      </div>
      <div className="flex items-start gap-1.5">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-white">
          <Sparkles
            className="h-2.5 w-2.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
        <p className="min-w-0 text-[0.6875rem] leading-snug text-[#0d0d0d]">
          Patients often recommend
          <span className="relative block whitespace-nowrap">
            <span className="ov-a ov-type inline-block font-bold text-[#6e1fa8]">
              ...Your Practice in Your Town...
            </span>
            <span className="ov-a ov-cursor absolute top-0.5 h-3 w-[2px] bg-[#6e1fa8]" />
          </span>
        </p>
      </div>
    </div>
  );
}

const channels = [
  { icon: Search, label: "Google search" },
  { icon: MapPin, label: "Maps" },
  { icon: Sparkles, label: "AI answers" },
];

/** Desktop split illustration: organic channels glowing vs a muted Ads add-on with a toggle. */
export function OrganicVsAds() {
  return (
    <div
      data-reveal
      data-anim
      style={{ "--i": 3 } as React.CSSProperties}
      className="card relative rounded-[24px] p-5 xl:p-6"
    >
      <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-4">
        <div>
          <ul className="space-y-2.5">
            {channels.map(({ icon: Icon, label }, i) => (
              <li
                key={label}
                className="ov-glow relative flex items-center gap-2.5 rounded-xl border border-violet-400/40 bg-violet-400/[0.08] px-3 py-2.5 text-small font-medium text-hi"
                style={{ "--g": i } as React.CSSProperties}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-400/20 text-violet-200">
                  <Icon
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex h-10 items-end gap-1.5" aria-hidden="true">
            {[22, 34, 44, 58, 72, 88].map((h, i) => (
              <span
                key={i}
                className="mock-bar flex-1 rounded-t-sm bg-violet-400/70"
                style={{ height: `${h}%`, "--b": i } as React.CSSProperties}
              />
            ))}
          </div>
          <p className="mt-3 text-micro font-medium text-lavender-100">
            Organic: builds every month
          </p>
        </div>
        <label className="group flex cursor-pointer flex-col self-center rounded-xl border border-line bg-white/[0.02] p-3.5 opacity-70 transition-[opacity,border-color] duration-300 has-[:checked]:border-violet-400/40 has-[:checked]:opacity-100">
          <span className="text-micro font-semibold uppercase tracking-[0.14em] text-meta">
            Ads
          </span>
          <span className="mt-1 text-small text-body">An add-on</span>
          <span className="mt-4 flex items-center gap-2.5">
            <input
              type="checkbox"
              className="peer sr-only"
              aria-label="Ads add-on (example toggle)"
            />
            <span
              aria-hidden="true"
              className="relative h-5 w-9 shrink-0 rounded-full bg-white/15 transition-colors duration-300 peer-checked:bg-violet-500 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-300 after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform after:duration-300 peer-checked:after:translate-x-4"
            />
            <span className="text-micro text-meta peer-checked:hidden">
              Off
            </span>
            <span className="hidden text-micro text-lavender-100 peer-checked:inline">
              On
            </span>
          </span>
        </label>
      </div>
      <div className="mt-4 flex justify-end">
        <ExampleChip />
      </div>
    </div>
  );
}

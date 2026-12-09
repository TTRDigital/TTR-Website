/*
 * Light-theme example mockups for the dentist Growth page, drawn in HTML/CSS
 * to look like the real products: a Google results page, a Maps local pack and
 * a ChatGPT-style answer. Illustrations only: plain text wordmarks (no logo
 * images), fictional practices plus "Your Practice", no real businesses, no
 * sponsored results. Each surface carries an "Example" tag.
 */
import type { CSSProperties, ReactNode } from "react";

const SANS = "Arial, Helvetica, sans-serif";

export function ExampleChip({ className = "" }: { className?: string }) {
  return (
    <span className={`rounded-full border border-[#dadce0] bg-white px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.08em] text-[#5f6368] ${className}`}>
      Example
    </span>
  );
}

export type Result = { key: string; site: string; url: string; title: string; snippet: string; you?: boolean };

export const YOU: Result = {
  key: "you",
  site: "Your Practice",
  url: "yourpractice.com",
  title: "Your Practice | Dentist in Your Town",
  snippet: "Implants, Invisalign and family dentistry. Same-week visits, most insurance accepted.",
  you: true,
};

export const OTHERS: Result[] = [
  { key: "a", site: "Bright Smile Family Dental", url: "brightsmilefamily.com", title: "Bright Smile Family Dental | Family Dentist", snippet: "Gentle family dentistry, cleanings and crowns. New patients welcome." },
  { key: "b", site: "Oak Street Dental Care", url: "oakstreetdentalcare.com", title: "Oak Street Dental Care: Dentistry for All Ages", snippet: "A calm, modern office for checkups, fillings and whitening." },
  { key: "c", site: "Lakeside Dental Group", url: "lakesidedentalgroup.com", title: "Lakeside Dental Group | General and Cosmetic Dentistry", snippet: "Comprehensive care for the whole family, evening hours available." },
  { key: "d", site: "Main Street Smiles", url: "mainstreetsmiles.com", title: "Main Street Smiles | Your Neighborhood Dentist", snippet: "Friendly dental care, emergency visits and teeth whitening." },
  { key: "e", site: "Gentle Care Dentistry", url: "gentlecaredentistry.com", title: "Gentle Care Dentistry | Anxiety-Free Dental Visits", snippet: "Sedation options and relaxed appointments for nervous patients." },
  { key: "f", site: "Town Center Dental", url: "towncenterdental.com", title: "Town Center Dental | Dentist Near You", snippet: "Convenient downtown location with Saturday appointments." },
  { key: "g", site: "Riverside Family Dentistry", url: "riversidefamilydentistry.com", title: "Riverside Family Dentistry | Kids and Adults", snippet: "Pediatric and adult dentistry under one roof." },
  { key: "h", site: "Parkview Dental Studio", url: "parkviewdentalstudio.com", title: "Parkview Dental Studio | Cosmetic Dentist", snippet: "Veneers, bonding and smile makeovers." },
  { key: "i", site: "Hillcrest Dental", url: "hillcrestdental.com", title: "Hillcrest Dental | Routine and Emergency Care", snippet: "Same-day emergency appointments when you need them." },
];

/** One organic result, styled like a real results page. */
export function ResultRow({ r }: { r: Result }) {
  return (
    <div className={`rounded-lg px-2.5 py-2 ${r.you ? "bg-[#f3ecff] ring-2 ring-[#a66bff]" : ""}`} style={{ fontFamily: SANS }}>
      <div className="flex items-center gap-2">
        <span className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[0.5625rem] font-bold ${r.you ? "bg-[#6e1fa8] text-white" : "bg-[#e8eaed] text-[#5f6368]"}`}>
          {r.site[0]}
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[0.6875rem] text-[#202124]">{r.site}</span>
          <span className="block truncate text-[0.625rem] text-[#188038]">https://{r.url}</span>
        </span>
      </div>
      <p className="mt-1 truncate text-[0.875rem] leading-snug text-[#1a0dab]">{r.title}</p>
      <p className="mt-0.5 line-clamp-1 text-[0.6875rem] leading-snug text-[#4d5156]">{r.snippet}</p>
    </div>
  );
}

/** Google results page frame: wordmark, search box, tabs. */
export function GoogleFrame({ query, caret = false, children, right }: { query: string; caret?: boolean; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="bg-white text-[#202124]" style={{ fontFamily: SANS }}>
      <div className="flex items-center gap-3 border-b border-[#ebebeb] px-3 pb-2 pt-3 sm:px-4">
        <span className="shrink-0 text-[1.125rem] font-semibold tracking-[-0.02em] text-[#5f6368]">Google</span>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-[#dfe1e5] px-3 py-1.5 shadow-[0_1px_4px_rgb(32_33_36/0.12)]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-[#9aa0a6]" aria-hidden="true">
            <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14" />
          </svg>
          <span className="min-w-0 truncate text-[0.8125rem] text-[#202124]">
            {query}
            {caret ? <span className="mock-caret ml-px inline-block h-[0.9em] w-px translate-y-[0.1em] bg-[#202124]" /> : null}
          </span>
        </div>
        {right}
      </div>
      <div className="flex gap-4 border-b border-[#ebebeb] px-3 text-[0.6875rem] text-[#5f6368] sm:px-4">
        <span className="border-b-2 border-[#1a73e8] py-1.5 font-medium text-[#1a73e8]">All</span>
        <span className="py-1.5">Maps</span>
        <span className="py-1.5">Images</span>
        <span className="hidden py-1.5 sm:inline">News</span>
      </div>
      {children}
    </div>
  );
}

/**
 * Results list where each row sits in a fixed slot and moves with a transform,
 * so "Your Practice" can slide up past the others. Only `visible` rows show.
 */
export function SlidingResults({ youPos, visible, rowH, others = OTHERS }: { youPos: number; visible: number; rowH: number; others?: Result[] }) {
  const slot = (p: number): CSSProperties => ({ transform: `translate3d(0, ${(p - 1) * rowH}px, 0)`, height: rowH });
  return (
    <div className="relative overflow-hidden px-1.5 sm:px-2.5" style={{ height: visible * rowH }}>
      {others.map((r, i) => {
        const p = i < youPos - 1 ? i + 1 : i + 2;
        return (
          <div key={r.key} className="absolute inset-x-1.5 top-0 transition-transform duration-700 ease-out-expo motion-reduce:transition-none sm:inset-x-2.5" style={slot(p)}>
            <ResultRow r={r} />
          </div>
        );
      })}
      <div className="absolute inset-x-1.5 top-0 z-[1] transition-transform duration-1000 ease-out-expo motion-reduce:transition-none sm:inset-x-2.5" style={slot(youPos)}>
        <ResultRow r={YOU} />
      </div>
    </div>
  );
}

function Stars({ n = 5 }: { n?: number }) {
  return (
    <span className="inline-flex text-[#fbbc04]" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" className="h-2.5 w-2.5">
          <path fill="currentColor" d="m12 17.27 6.18 3.73-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </span>
  );
}

function Pin({ label, you = false, style }: { label: string; you?: boolean; style: CSSProperties }) {
  return (
    <span className="absolute -translate-x-1/2 -translate-y-full" style={style}>
      <svg viewBox="0 0 24 34" className={you ? "h-8 w-[22px] drop-shadow" : "h-6 w-[17px]"} aria-hidden="true">
        <path fill={you ? "#6e1fa8" : "#ea4335"} d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 34 12 34s12-13.5 12-22.3C24 5.2 18.6 0 12 0" />
        <text x="12" y="15.5" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily={SANS}>
          {label}
        </text>
      </svg>
    </span>
  );
}

const PACK = [
  { key: "a", name: "Bright Smile Family Dental", rating: "4.8", reviews: 312, meta: "Dentist · 1.4 mi · Open, closes 6 PM" },
  { key: "you", name: "Your Practice", rating: "4.9", reviews: 268, meta: "Dentist · 0.8 mi · Open, closes 7 PM", you: true },
  { key: "b", name: "Oak Street Dental Care", rating: "4.7", reviews: 189, meta: "Dentist · 2.1 mi · Open, closes 5 PM" },
];

/** Google Maps local pack: a light map tile with pins and the 3-pack list. */
export function MapPack({ query = "dentist near me" }: { query?: string }) {
  return (
    <GoogleFrame query={query}>
      <div className="relative h-[7.5rem] overflow-hidden bg-[#eef0f3]">
        {/* parks, water and roads */}
        <span className="absolute left-[8%] top-[18%] h-[38%] w-[22%] rounded-[40%] bg-[#d4ebd0]" />
        <span className="absolute bottom-[-20%] right-[-6%] h-[60%] w-[35%] rounded-[45%] bg-[#c6dcf5]" />
        <span className="absolute inset-x-0 top-[44%] h-[7px] bg-white" />
        <span className="absolute inset-y-0 left-[38%] w-[6px] bg-white" />
        <span className="absolute inset-y-0 left-[72%] w-[4px] -skew-x-12 bg-white" />
        <span className="absolute inset-x-0 top-[78%] h-[4px] bg-[#fde293]" />
        <Pin label="A" style={{ left: "22%", top: "40%" }} />
        <Pin label="B" you style={{ left: "52%", top: "55%" }} />
        <Pin label="C" style={{ left: "80%", top: "36%" }} />
      </div>
      <ul className="divide-y divide-[#ebebeb] px-3 sm:px-4">
        {PACK.map((p, i) => (
          <li key={p.key} className={`flex items-center justify-between gap-3 py-2 ${p.you ? "-mx-2 rounded-lg bg-[#f3ecff] px-2 ring-2 ring-[#a66bff]" : ""}`}>
            <div className="min-w-0">
              <p className="truncate text-[0.875rem] text-[#1a0dab]">
                <span className="mr-1 text-[0.6875rem] font-bold text-[#5f6368]">{String.fromCharCode(65 + i)}</span>
                {p.name}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[0.6875rem] text-[#4d5156]">
                {p.rating} <Stars /> <span>({p.reviews})</span>
              </p>
              <p className="mt-0.5 truncate text-[0.6875rem] text-[#4d5156]">{p.meta}</p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-[#dadce0] px-2.5 py-1 text-[0.6875rem] font-medium text-[#1a73e8] sm:inline">Directions</span>
          </li>
        ))}
      </ul>
    </GoogleFrame>
  );
}

/** A ChatGPT-style answer in a light chat window. */
export function ChatAnswer() {
  return (
    <div className="bg-white text-[#0d0d0d]" style={{ fontFamily: SANS }}>
      <div className="flex items-center justify-between border-b border-[#ececec] px-3 py-2.5 sm:px-4">
        <span className="text-[0.9375rem] font-semibold text-[#5d5d5d]">ChatGPT</span>
      </div>
      <div className="space-y-3 px-3 py-3 sm:px-4">
        <p className="ml-auto w-fit max-w-[85%] rounded-3xl bg-[#f4f4f4] px-3.5 py-2 text-[0.8125rem] leading-snug">
          Who&apos;s a good dentist for implants in your town?
        </p>
        <div className="text-[0.8125rem] leading-relaxed text-[#0d0d0d]">
          <p>
            A well-reviewed option for implants in your town is <strong>Your Practice</strong>. Patients mention:
          </p>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-[0.75rem]">
            <li>Same-week implant consults</li>
            <li>Gentle care and clear pricing</li>
            <li>Close to downtown, with evening hours</li>
          </ul>
          <span className="mt-2.5 flex max-w-[16rem] items-center gap-2 rounded-xl border border-[#e5e5e5] px-2.5 py-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#6e1fa8] text-[0.5625rem] font-bold text-white">Y</span>
            <span className="min-w-0">
              <span className="block truncate text-[0.6875rem] font-medium">Dental Implants in Your Town</span>
              <span className="block truncate text-[0.625rem] text-[#8f8f8f]">yourpractice.com</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

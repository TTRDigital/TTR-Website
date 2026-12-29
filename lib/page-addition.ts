/*
 * A TTR OS page addition (TTR-6092; the same contract as Alpha, Valencia and Water Damage Pro): an approved change to one of the
 * site's own pages, keyed by its address. The page keeps its own copy. A published addition can replace the H1, change one sentence
 * of the opening words ("from" to "to", only when "from" is found), put a new first sentence in front of them, and add sections
 * before the page's questions. With no published addition nothing changes. Pure (no server-only import), so node:test can run it.
 *
 * Ben's guard: a new H1 or first sentence is visible words, so only a published addition (Kia's OK and the client's yes) changes the
 * page. Visitors read the published perspective (lib/sanity/fetch.ts) and the query leaves drafts out on top of that; a signed TTR OS
 * preview reads the "drafts" perspective, which lays a draft over its published id, so the preview still shows it.
 */

export type AdditionBlock = { _type?: string; _key?: string; children?: { text?: string }[]; [k: string]: unknown };
export type AdditionSection = { key: string; heading: string; body: AdditionBlock[]; bullets: string[] };
export type PageAddition = { path: string; h1?: string; firstSentence?: { from: string; to: string }; leadSentence?: string; sections: AdditionSection[] };

export const ADDITION_QUERY = `*[_type == "pageAddition" && !(_id in path("drafts.**")) && path in $paths] | order(_updatedAt desc)[0]{ _id, path, h1, firstSentence{ from, to }, leadSentence, sections[]{ _key, heading, body, bullets } }`;

/** "/services/seo/" and "/services/seo" are one page (this site's addresses have no end slash; TTR OS writes either). */
export function normPath(p: unknown): string {
  const s = String(p ?? "").trim().split(/[?#]/)[0].replace(/^\/+|\/+$/g, "");
  return s ? `/${s}/` : "/";
}
export function additionPaths(path: string): string[] {
  const p = normPath(path);
  return p === "/" ? ["/"] : [p, p.slice(0, -1)];
}

const str = (x: unknown): string | undefined => (typeof x === "string" && x.trim() ? x.trim() : undefined);
const hasText = (blocks: AdditionBlock[]) => blocks.some((b) => b?._type === "block" && (b.children ?? []).some((c) => (c?.text ?? "").trim()));

/** A Sanity document as an addition, or null when it is none, is a draft, or changes nothing. */
export function cleanAddition(raw: unknown): PageAddition | null {
  const d = (raw ?? {}) as Record<string, unknown>;
  if (!d || typeof d !== "object" || String(d._id ?? "").startsWith("drafts.")) return null;
  const path = typeof d.path === "string" && d.path.trim() ? normPath(d.path) : "";
  if (!path) return null;
  const fs = (d.firstSentence ?? {}) as Record<string, unknown>;
  const from = str(fs.from), to = str(fs.to);
  const sections = (Array.isArray(d.sections) ? d.sections : []).flatMap((x, i) => {
    const s = (x ?? {}) as Record<string, unknown>;
    const heading = str(s.heading);
    const body = (Array.isArray(s.body) ? (s.body as AdditionBlock[]) : []).filter((b) => b && b._type === "block");
    const bullets = (Array.isArray(s.bullets) ? s.bullets : []).map(str).filter((b): b is string => !!b);
    if (!heading || (!hasText(body) && !bullets.length)) return [];
    return [{ key: str(s._key) ?? `add-${i}`, heading, body, bullets }];
  });
  const a: PageAddition = { path, h1: str(d.h1), firstSentence: from && to ? { from, to } : undefined, leadSentence: str(d.leadSentence), sections };
  return a.h1 || a.firstSentence || a.leadSentence || a.sections.length ? a : null;
}

/**
 * How the opening words are compared (as on Valencia #34 and Water Damage Pro #50). TTR OS reads the sentence off the live page, so it arrives
 * as the visitor reads it: entities decoded, spaces collapsed, quotes as printed. Both sides are compared with any run of spaces as one, curly
 * quotes straight and entities decoded; letters, words and punctuation must still match exactly.
 */
const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"' };
const QUOTES: Record<string, string> = { "\u2018": "'", "\u2019": "'", "\u201A": "'", "\u2032": "'", "\u201C": '"', "\u201D": '"', "\u201E": '"', "\u2033": '"' };
function looseMap(text: string): { s: string; start: number[]; end: number[] } {
  let s = "";
  const start: number[] = [], end: number[] = [];
  for (const m of text.matchAll(/&#?[a-zA-Z0-9]+;|[\s\S]/gu)) {
    const raw = m[0];
    let c = raw;
    if (raw.length > 1 && raw.startsWith("&")) {
      const n = raw[1] === "#" ? (/^&#x/i.test(raw) ? parseInt(raw.slice(3, -1), 16) : parseInt(raw.slice(2, -1), 10)) : NaN;
      c = Number.isFinite(n) && n > 0 ? String.fromCodePoint(n) : (ENTITIES[raw.slice(1, -1)] ?? raw);
    }
    c = /\s/.test(c) || c === "\u00a0" ? " " : (QUOTES[c] ?? c);
    if (c === " " && s.endsWith(" ")) { end[end.length - 1] = m.index! + raw.length; continue; }
    s += c; start.push(m.index!); end.push(m.index! + raw.length);
  }
  return { s, start, end };
}
/** Where `from` (as read off the page) is in `text`, as offsets in `text`; null when it isn't there. */
export function findLoose(text: string, from: string): { at: number; end: number } | null {
  const want = looseMap(from).s.trim();
  if (!want || !text) return null;
  const m = looseMap(text);
  const i = m.s.indexOf(want);
  return i < 0 ? null : { at: m.start[i], end: m.end[i + want.length - 1] };
}

/** The banner with the addition applied: its H1 and its opening words. With no addition both come back as they were. */
export function applyBanner(heading: string, opening: string, a: PageAddition | null): { heading: string; opening: string } {
  if (!a) return { heading, opening };
  let words = opening;
  const hit = a.firstSentence && words ? findLoose(words, a.firstSentence.from) : null;
  if (hit) words = words.slice(0, hit.at) + a.firstSentence!.to + words.slice(hit.end);
  if (a.leadSentence && !words.startsWith(a.leadSentence)) words = words ? `${a.leadSentence} ${words}` : a.leadSentence;
  return { heading: a.h1 ?? heading, opening: words };
}

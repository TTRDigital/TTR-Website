/**
 * Pitch screen for the TTR website's contact form (Kia, Dec 17: "I'm getting so much spam, block the bots and spam").
 * Sellers write to the form to pitch their own services (white-label work, backlinks, offshore developers, "I saw your
 * website"). A real customer asks TTR for help; a seller offers help. This looks for the seller's own phrases.
 * It only marks, it never drops: customers use some of these phrases too. TTR OS keeps every message and screens it itself.
 * No imports, so tests can run it directly.
 */

/** Phrases a seller uses about themselves. Our own offer ("free audit", on the form's button) is not one: customers ask for it. */
const SELLER_PHRASES = [
  "white-label", "white label", "paid test", "extra hands", "i'm a developer", "i am a developer", "i'm a freelance", "i am a freelance",
  "freelancer", "our agency", "my agency", "we offer", "our services", "we specialize", "we specialise", "i specialize", "i specialise",
  "our team of", "i can help you", "i'd be glad to", "i would be glad to", "happy to share",
  "guest post", "backlink", "link building", "link-building", "outsourc", "offshore", "reseller", "partnership opportunity", "collaboration opportunity",
  "i came across", "i noticed your website", "i was looking at your", "i saw you", "i saw your", "live demo", "my portfolio", "our portfolio",
  "increase your traffic", "rank your website", "rank #1", "first page of google", "boost your", "cold email", "lead generation services",
  "post reviews", "local guides", "gmb expert", "reviews never remove", "remove bad reviews", "pay after", "advance payment",
  "100% guarantee", "add my whatsapp", "whatsapp number", "whatsapp link", "wa.me/", "telegram", "crypto", "casino", "seo expert", "dm me",
  "quick call this week", "15 minute call", "15-minute call", "quick chat", "extra capacity", "overflow work", "build for agencies", "for agencies",
];

const URL_RE = /(https?:\/\/|www\.)[^\s]+/gi;

/** A web address as the name: a bot, not a person. */
export const linkInName = (name: string) => /https?:\/\//i.test(name);

/** Pure: why this message may be a seller's pitch, or "". At least 2 seller phrases, or 1 phrase plus a link, or 3 or more links. */
export function pitchVerdict(message?: string | null): string {
  const text = String(message ?? "").toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const hits = SELLER_PHRASES.filter((p) => text.includes(p));
  const links = (text.match(URL_RE) ?? []).length;
  if (links >= 3) return "many links";
  if (/wa\.me\/|whatsapp/i.test(text) && (hits.length >= 1 || links >= 1)) return "WhatsApp with a seller's phrase or a link";
  if (hits.length >= 2) return `seller's phrases: ${hits.slice(0, 3).join(", ")}`;
  if (hits.length >= 1 && links >= 1) return `a seller's phrase with a link: ${hits[0]}`;
  return "";
}

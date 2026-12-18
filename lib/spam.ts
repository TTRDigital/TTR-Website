/**
 * Pitch screen for the TTR website's contact form (Kia, Dec 17: "I'm getting so much spam, block the bots and spam").
 * Sellers write to the form to pitch their own services (white-label work, backlinks, offshore developers, "I saw your
 * website"). A real customer asks TTR for help; a seller offers help. This looks for the seller's own phrases.
 * A screened send is never delivered (the visitor still sees success, so a bot learns nothing) and is logged.
 * No imports, so tests can run it directly.
 */

/** Phrases a seller uses about themselves. A customer asking for SEO or web design does not say these. */
const SELLER_PHRASES = [
  "white-label", "white label", "paid test", "extra hands", "i'm a developer", "i am a developer", "i'm a freelance", "i am a freelance",
  "freelancer", "our agency", "my agency", "we offer", "our services", "we specialize", "we specialise", "i specialize", "i specialise",
  "our team of", "i can help you", "i'd be glad to", "i would be glad to", "happy to share", "free audit", "free website audit", "free seo audit",
  "guest post", "backlink", "link building", "link-building", "outsourc", "offshore", "reseller", "partnership opportunity", "collaboration opportunity",
  "i came across", "i noticed your website", "i was looking at your", "i saw you", "i saw your", "live demo", "my portfolio", "our portfolio",
  "increase your traffic", "rank your website", "rank #1", "first page of google", "boost your", "cold email", "lead generation services",
  "post reviews", "local guides", "gmb expert", "reviews never remove", "remove bad reviews", "pay after", "advance payment",
  "100% guarantee", "add my whatsapp", "whatsapp number", "whatsapp link", "wa.me/", "telegram", "crypto", "casino", "seo expert", "dm me",
  "quick call this week", "15 minute call", "15-minute call", "quick chat", "extra capacity", "overflow work", "build for agencies", "for agencies",
];

const URL_RE = /(https?:\/\/|www\.)[^\s]+/gi;

export type SpamVerdict = { spam: boolean; reason: string };

/** Pure: is this send a seller's pitch? At least 2 seller phrases, or 1 phrase plus a link in the message, or 3 or more links. */
export function pitchVerdict(input: { name?: string; message?: string | null; business?: string }): SpamVerdict {
  const text = String(input.message ?? "").toLowerCase().replace(/[\u2018\u2019]/g, "'");
  const hits = SELLER_PHRASES.filter((p) => text.includes(p));
  const links = (text.match(URL_RE) ?? []).length;
  if (links >= 3) return { spam: true, reason: "many links" };
  if (/wa\.me\/|whatsapp/i.test(text) && (hits.length >= 1 || links >= 1)) return { spam: true, reason: "whatsapp pitch" };
  if (hits.length >= 2) return { spam: true, reason: `pitch: ${hits.slice(0, 3).join(", ")}` };
  if (hits.length >= 1 && links >= 1) return { spam: true, reason: `pitch with a link: ${hits[0]}` };
  if (/https?:\/\//i.test(String(input.name ?? ""))) return { spam: true, reason: "link in name" };
  return { spam: false, reason: "" };
}

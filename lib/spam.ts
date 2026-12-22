/**
 * Pitch screen for the TTR website's contact form (Kia, Dec 17: "I'm getting so much spam, block the bots and spam").
 * A seller offers us help. A real customer asks for it, often in the same words: "SEO", "our services", "free audit", "I saw your ad".
 *
 *   spam    : a seller's offer to us. Never delivered (the visitor still sees success, so a seller learns nothing) and logged.
 *   suspect : it could be either. Delivered, marked as a possible pitch. When in doubt a request must reach us.
 *
 * The visitor is told "We got it" either way, so a real customer who is dropped never knows to call. Before a phrase goes into OFFERS, ask whether
 * a dentist, builder or spa owner could write it about their own business, their last agency, or the free audit this site offers.
 * No imports, so tests can run it directly.
 */

const any = (...parts: string[]) => new RegExp(`(?<![a-z0-9])(?:${parts.join("|")})(?![a-z0-9])`, "g");
// Up to three describing words ("affordable monthly"), never words that turn the sentence round ("we are not an", "we offer roofing and need").
// The one capturing group: what it holds is the writer's own words, a name perhaps, so report() leaves it out.
const FEW_WORDS = "((?:(?!(?:an?|the|my|our|your|their|whose|and|but|or|so|not|no|with|using|paying|need|want|on) )[a-z0-9&/-]+ ){0,3})";
const TRADE = "(?:seo|gmb|backlinks?|link[- ]building|guest posts?|web(?:site)? (?:design|development)|lead generation|cold (?:email|outreach)|google reviews)";

/** A seller offering us something. */
const OFFERS = any(
  `we (?:also |can )?(?:offer|sell|provide) ${FEW_WORDS}${TRADE}`,
  `(?:we are|we're|i am|i'm) (?:an? )?${FEW_WORDS}${TRADE} (?:company|agency|team|partner|firm|expert|specialist|provider)`,
  "(?:we|i) can (?:help you|put you on|put your|rank you|rank your)",
  "free ((?:[a-z]+ ){0,3})(?:audit|analysis|report|review) (?:of|for|on) your (?:web ?site|site|business|company|agency)",
  "(?:increase|boost|grow|double|triple) your (?:traffic|sales|leads|rankings?|revenue|business|agency)",
  "rank your (?:web ?site|site)",
  "white[- ]label (?:agency|partner|team)",
  "help(?:ing)? agencies|reseller (?:plans?|panels?|prices|pricing|program|partners?)",
  "(?:partnership|collaboration) opportunity",
  "publish a guest post|guest posts? (?:on your|placements?|available|services?)",
  "under your (?:own )?(?:brand|logo)",
  "high da|d[ar] ?[0-9]{2}|do-?follow",
  "paid test",
  "overflow work",
  "reviews never remove",
);

/** Sellers write these, and so do customers: "our services pages get no visits", "our last freelancer", "I saw your ad", "reach me on WhatsApp". */
const EITHER = any(
  "i(?:'m| am) a developer|freelance[a-z]*|(?:our|my) agency|agencies like yours|for agencies",
  "we offer|our services|(?:we|i) speciali[sz]e|our team of|i(?:'d| would) be glad to|happy to share|(?:our|my) portfolio|live demo",
  "white[- ]label|backlinks?|link[- ]building|guest posts?|outsourc[a-z]*|offshore|resellers?|extra hands|extra capacity|cold email|lead generation services",
  "i came across|i noticed your website|i was looking at your|i saw you[a-z]*",
  "rank #1|first page of google|seo experts?|gmb experts?|post reviews|local guides|remove bad reviews|pay after|advance payment|100% guarantee",
  "whatsapp|wa\\.me(?=/)|telegram|crypto|casino|dm me|quick chat|quick call this week|15[- ]minute call",
);

/** After "interested in": what a seller wants from us, never a customer. */
const SELLER_WANTS =
  "(?:an? |the |your |some |paid )?(?:guest|sponsor|publish|contribut|writ|post|plac|partner|collaborat|work|help|offer|sell|advertis|exchang|link|backlink|discuss|explor|connect|speak|talk|(?:increas|boost|grow|improv|rank)[a-z]* your)";
/** The writer asks for something for themselves, or quotes someone else. Such a message is never dropped, whatever phrases it has. */
const ASKS_FOR_HELP = any(
  "(?:i|we|and)(?:(?:'d| would) (?:really |also )?(?:like|love)|(?: really| also| just)? (?:need|want))(?! to (?:offer|introduce|share|publish|contribute|partner|connect|discuss|explore|help you|show you|send you|work with you|know if|know who|see if)\\b)",
  "help (?:us|me|my|our)(?! (?:clients|customers|partners)\\b)",
  "(?<!\\byou )(?<!\\byou're )(?<!\\byou are )looking for(?! (?:agenc|partner|reseller))",
  "(?:can|could) you (?:please )?(?:help|audit|fix|improve|build|check|review|look|take a look)",
  "do you (?:offer|do|provide|sell|work with)",
  "how much (?:do|does|is|would|for)(?! you (?:pay|spend)\\b)|what (?:do|would) you charge|how do (?:i|we)",
  // Someone repeating a seller's words, or ours: "I keep getting calls that say ...", "your ad says ...".
  "told (?:me|us)|(?:say|says|said|saying|offering|promised|promising)(?: me| us)?|got an? (?:email|call|message)|is (?:that|this|it) (?:real|true|legit|a scam)",
  // "Interested in white label SEO for our clients." A seller asks whether we are ("are you interested in", "Interested in backlinks?"), or wants to post or partner.
  `(?:(?:i am|i'm|im|we are|we're) (?:also |very |really )?|(?<=^|[.!?:;,)] ?)(?!interested in [^.!?]*\\?))interested in(?! ${SELLER_WANTS})`,
  "(?<=^|[.!?] ?)yes(?=,? (?:please|to)\\b)|(?<!reply )yes please",
  "(?:our|my) (?:old|last|former|previous) (?:[a-z]+ )?(?:agency|company|vendor|guy|person|freelancer)|(?:our|my) (?:rankings?|traffic|calls|leads) (?:fell|dropped|went down|disappeared)",
  "do you take(?= white[- ]label)|applying for",
  "necesito|necesitamos|quiero|queremos|quisiera|quisi\u00e9ramos|busco|buscamos",
);

/** "Grow your business" and "increase your leads" are slogans, on our own pages too. Several of them are one offer. */
const SLOGAN = /^(?:increase|boost|grow|double|triple) your /;
const URL_RE = /(https?:\/\/|www\.)[^\s]+/g;

export type SpamVerdict = { spam: boolean; suspect: boolean; reason: string };

/** The phrases found, once each, without the writer's own words in them: the reason is logged, and "I am Ana Diaz, SEO expert" holds a name. */
const report = (text: string, phrases: RegExp) =>
  [...text.matchAll(phrases)].map(([phrase, ...own]) => own.reduce((p: string, words) => (words ? p.replace(words, "\u2026 ") : p), phrase));

/** Pure: is this send a seller's pitch, a possible one, or neither? */
export function pitchVerdict(input: { name?: string; message?: string | null; business?: string }): SpamVerdict {
  if (/https?:\/\//i.test(String(input.name ?? ""))) return { spam: true, suspect: false, reason: "link in name" };

  const text = String(input.message ?? "").toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ");
  const links = text.match(URL_RE)?.length ?? 0;
  const offers = [...new Set(text.match(OFFERS) ?? [])];
  // The offers are taken out first, so one phrase never counts twice.
  const rest = text.replace(OFFERS, " ");
  const either = [...new Set(rest.match(EITHER) ?? [])];
  const reason = [...new Set([...report(text, OFFERS), ...report(rest, EITHER)]), ...(links ? [`${links} link${links > 1 ? "s" : ""}`] : [])].slice(0, 4).join(", ");

  // One offer alone can be a customer's sentence that happens to fit, so it takes a second offer, or two more signs.
  const offerCount = offers.filter((o) => !SLOGAN.test(o)).length + (offers.some((o) => SLOGAN.test(o)) ? 1 : 0);
  const pitch = offerCount >= 2 || (offerCount === 1 && either.length + (links ? 1 : 0) >= 2);
  if (pitch && text.search(ASKS_FOR_HELP) === -1) return { spam: true, suspect: false, reason: `pitch: ${reason}` };

  const suspect = offers.length >= 1 || either.length >= 2 || (either.length === 1 && links >= 1) || links >= 3;
  return { spam: false, suspect, reason: suspect ? reason : "" };
}

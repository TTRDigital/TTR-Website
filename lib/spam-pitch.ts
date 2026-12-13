/*
 * Cold sales pitches that come through the "Contact us" form (Kia, Dec 8: "so many spammy leads"). A hidden field, a speed check and reCAPTCHA stop bots, but
 * not a person, or an outsourced tool, who types a pitch ("we give you a trained virtual assistant", "I'd love to show you how"). A real lead asks for help; a pitch
 * offers it. So this reads the message (and business) for the way sellers write.
 *   drop    : one strong phrase, or two weaker ones: the lead is not delivered and nobody is emailed (the visitor sees the normal thank-you, so a seller learns nothing).
 *   suspect : one weaker phrase: the lead is still delivered, tagged "suspect", so a real person with an odd sentence is never lost.
 * Pure, no imports, tested in tests/spam-pitch.test.mjs.
 */
const STRONG: [RegExp, string][] = [
  [/\b(i|we)\s+(offer|provide|specialize in|help (businesses|agencies|companies|brands))\b[^.]{0,80}\b(you|your business|clients)\b/i, "offers a service"],
  [/\bsending you a private message through your website\b/i, "private message through your website"],
  [/\bi\s+(know|am sure|can promise)\s+i can help\b/i, "I know I can help"],
  [/\b(trained|dedicated|full[- ]time)\s+virtual assistant\b/i, "virtual assistant offer"],
  [/\bat a fraction of the cost\b/i, "at a fraction of the cost"],
  [/\b(guest post|sponsored post|link[- ]building (service|package)|backlink (package|service))/i, "guest post or link building offer"],
  [/\b(white[- ]label|outsourc(e|ing) (your|the) )/i, "white label or outsourcing offer"],
  [/\bi('d| would) love to (show|walk) you\b/i, "I'd love to show you"],
  [/\blet me know if we can connect (this|next) week\b/i, "let me know if we can connect"],
  [/\b(free|complimentary) (seo |website |site )?(audit|analysis|report) (for|of) your (website|site)\b/i, "free audit offer"],
  [/\b(this is not spam|if you no longer wish to receive)\b/i, "not-spam or unsubscribe line"],
  [/\b(increase|boost|double|triple) your (traffic|sales|leads|rankings)\b[^.]{0,60}\b(guarantee|in \d+ days)\b/i, "guaranteed results offer"],
];
const WEAK: [RegExp, string][] = [
  [/\bi (came across|found|noticed) your (website|site|company)\b/i, "I came across your website"],
  [/\b(our|my) (team|company|agency|platform|software|service)\b[^.]{0,60}\b(can|will)\s+(help|get|give|boost|grow)\b/i, "our team can help you"],
  [/\b(quick question|reaching out|reach out)\b/i, "reaching out"],
  [/\bfirst page of google\b/i, "first page of Google"],
  [/\b(case stud(y|ies)|demo|schedule a (quick )?(call|demo))\b/i, "demo or case study"],
  [/\b(10x|100%|limited time|special offer|no obligation)\b/i, "sales words"],
  [/\bai (system|agents?|tool)\b[^.]{0,60}\b(automate|maintain|manage)\b/i, "automation pitch"],
];

export type PitchVerdict = { drop: boolean; suspect: boolean; reasons: string[] };

/** Read the free-text parts of a lead. A short plain message with a phone number and a need is never flagged by the weaker phrases alone. */
export function coldPitch(lead: { message?: string; business?: string; name?: string }): PitchVerdict {
  const text = [lead.message, lead.business].filter(Boolean).join(" \n ").slice(0, 4000);
  if (!text.trim()) return { drop: false, suspect: false, reasons: [] };
  const strong = STRONG.filter(([re]) => re.test(text)).map(([, why]) => why);
  const weak = WEAK.filter(([re]) => re.test(text)).map(([, why]) => why);
  const drop = strong.length >= 1 || weak.length >= 2;
  return { drop, suspect: !drop && weak.length === 1, reasons: [...strong, ...weak] };
}

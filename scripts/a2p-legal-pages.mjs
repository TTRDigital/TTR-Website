// Terms & Conditions for Twilio A2P 10DLC registration.
// Rewrites the body of the terms page in Sanity (page-terms).
// Patches only; never deletes. Client has no token (proxy adds auth).
// The Privacy Policy is not in Sanity: its text is lib/data/privacy-policy.ts.
import { createClient } from "@sanity/client";
import { legalBody } from "../lib/legal-text.ts";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2025-02-19",
  useCdn: false,
});

const LEGAL = "TTR Digital Marketing LLC";
const EMAIL = "ttrdigitalmarketingteam@gmail.com";
const PHONE = "(786) 460-1311";
const PHONE_HREF = "tel:+17864601311";
const ADDRESS = "1000 Brickell Ave Ste 715, Miami, FL 33131";
const PRIVACY_URL = "https://www.ttrdigitalmarketing.com/privacy-policy";
const UPDATED = "October 18, 2026";

const contactLines = [
  `${LEGAL} (doing business as TTR Digital Marketing)`,
  `Address: ${ADDRESS}`,
  `Email: [${EMAIL}](mailto:${EMAIL})`,
  `Phone: [${PHONE}](${PHONE_HREF})`,
];

const terms = legalBody([
  "## About us",
  `This website is run by ${LEGAL}, which does business as TTR Digital Marketing ("we", "us" or "our"). By using this website you agree to these terms. If you do not agree, please do not use the site.`,
  "## Information on this site",
  "The content on this site is for general information only. It is not legal, financial or professional advice for your specific situation. Marketing results depend on many factors outside our control, and past results do not promise future results.",
  "## Our services",
  "Any services we provide are covered by a separate written agreement between you and TTR Digital Marketing. If that agreement conflicts with these terms, the agreement wins.",
  "## Calls and emails",
  "When you send us a form, we may call or email you about your request. Sending a form does not sign you up for text messages; see the SMS program below.",
  "## TTR Digital Marketing SMS Program",
  "By separately opting in, you agree to receive text messages from TTR Digital Marketing in the categories you selected. Service messages may include inquiry responses, consultation scheduling, appointment reminders, and service updates. Marketing messages, if separately selected, may include promotions and service offers.",
  "Message frequency varies. Message and data rates may apply. Consent to marketing messages is not a condition of purchase.",
  "Opt out: **Reply STOP to unsubscribe.** You may receive one confirmation message after opting out.",
  `Help: **Reply HELP for assistance,** email [${EMAIL}](mailto:${EMAIL}), or call [${PHONE}](${PHONE_HREF}).`,
  "Carriers are not liable for delayed or undelivered messages.",
  `See our Privacy Policy at [${PRIVACY_URL}](/privacy-policy) for information about how we handle personal information.`,
  "## Intellectual property",
  "The text, graphics, logos and other content on this site belong to TTR Digital Marketing or its licensors. Please do not copy them without permission.",
  "## Links to other sites",
  "We may link to other websites. We are not responsible for their content or privacy practices.",
  "## Limitation of liability",
  "This site is provided as is. To the extent allowed by law, TTR Digital Marketing is not liable for any damages that come from using this site.",
  "## Changes",
  "We may update these terms from time to time. The date at the top shows when they last changed.",
  "## Contact",
  ...contactLines.map((l) => `- ${l}`),
]);

const tx = client
  .transaction()
  .patch("page-terms", (p) =>
    p.set({
      title: "Terms & Conditions",
      heading: "Terms & Conditions",
      intro: `These terms apply to your use of the TTR Digital Marketing website and our SMS program. Last updated ${UPDATED}.`,
      body: terms,
      "seo.title": "Terms & Conditions | TTR Digital Marketing",
      "seo.description": "Terms for the TTR Digital Marketing website and SMS program. Reply STOP to opt out of texts or HELP for help.",
    }),
  );

const res = await tx.commit();
console.log("Patched", res.documentIds.join(", "));

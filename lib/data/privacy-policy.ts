/*
 * The Privacy Policy, shown at /privacy-policy. The text lives here and not in the studio, so a change to what the site loads, or to where
 * its forms send people's details, can change the policy in the same pull request. tests/privacy-policy.test.mjs fails when the
 * site's security policy (next.config.ts) allows a service that this text doesn't name.
 *
 * Formatting: "## " heading, "- " bullet, **bold**, [label](url). Change PRIVACY_UPDATED with the text.
 */
export const PRIVACY_UPDATED = "January 2, 2027";

export const privacySeo = {
  title: "Privacy Policy | TTR Digital Marketing",
  description: "How TTR Digital Marketing LLC collects, uses and protects your information, including SMS consent. We never sell or share your mobile number for marketing.",
};

export const privacyIntro = `How TTR Digital Marketing LLC collects, uses and protects the information you share on this website, including text message consent. Last updated ${PRIVACY_UPDATED}.`;

export const privacyLines = [
  "## Who we are",
  `TTR Digital Marketing is the business name of TTR Digital Marketing LLC, a digital marketing agency. We provide SEO, AI search optimization, Google Ads, Meta Ads, website design, social media marketing, GoHighLevel CRM setup and AI agents for businesses. In this policy, "we", "us" and "our" mean TTR Digital Marketing LLC.`,
  "## Information we collect through our forms",
  "When you fill out a form on this website, we collect:",
  "- Your name, phone number, email address, business name and the service you are interested in.",
  "- Your website address and any message you write, if you give them.",
  "- Your text message choices: whether you ticked the box for service messages, the box for marketing messages, or neither. When you tick a box, we also record the date and time, the page you were on, the phone number you entered, the exact consent wording and its version, and your IP address and browser type, as a record of your consent.",
  "- How you found us and where you sent the form: the page you sent it from, the first page you visited, the website that sent you, and any campaign tags in the link (such as UTM, gclid or fbclid values).",
  "When you press the button to send a form, our website sends your details to TTR OS, our own business software, together with your IP address and browser type. TTR OS runs on hosting, database and AI services from other companies, and may pass your details on to service providers, such as those listed below, but not for their own marketing or promotional purposes. We check forms for spam automatically, and a message that looks like spam may not reach us.",
  "## Information collected automatically",
  "Like most websites, our servers and service providers receive basic technical data when you visit, such as your IP address, browser and device type, the pages you view and the time of your visit.",
  "## How we use your information",
  "- To reply to your inquiry, schedule a consultation and provide the services you ask for.",
  "- To send text messages, but only in the categories you selected (see SMS Communications below).",
  "- To call or email you about your request.",
  "- To understand how our website is used and improve it.",
  "- To protect our forms from spam and abuse.",
  "- To keep records we need for legal, tax and compliance reasons, including records of SMS consent and opt-outs.",
  "## SMS Communications",
  "If you opt in to text messages, TTR Digital Marketing will use your mobile number to send the message categories you selected. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.",
  "We do not sell, rent, or share your mobile number, SMS opt-in data, or consent with third parties, affiliates, or lead generators for marketing or promotional purposes. We may disclose information to service providers solely as necessary to operate and deliver our messaging program, subject to confidentiality and use restrictions.",
  "Giving us your phone number on a form does not sign you up for text messages. We text you only if you tick a text message box, and only in the categories you tick.",
  "## Service providers that process your information",
  "We use these providers to run our website and business. They process information on our behalf and only as needed to provide their service to us, except that Google may also use information from Google Analytics and YouTube, as described below this list:",
  "- **GoHighLevel (LeadConnector):** a customer relationship management system. It received the details from our forms until January 2, 2027, and may still store them. We may also use it to send emails and text messages.",
  "- **Twilio:** delivers our text messages to mobile carriers.",
  "- **Vercel:** hosts this website and TTR OS, and provides Vercel Web Analytics and Speed Insights.",
  "- **Google reCAPTCHA:** the \"I'm not a robot\" check, which protects our forms from spam and abuse (see Cookies and analytics below).",
  "- **Google Analytics:** measures how visitors use our website (see Cookies and analytics below).",
  "- **YouTube, which belongs to Google:** plays the videos we show on our website.",
  "Google may also use information it receives through Google Analytics and YouTube for its own purposes, such as improving its services and measuring how well ads work. Google explains this in [How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites).",
  "## How we share information",
  "We do not sell your personal information. We share it only with service providers, such as those listed above, as needed to run our business and deliver our services, and when the law requires it, for example to answer a valid legal request. Mobile numbers, SMS opt-in data and consent are never shared with anyone for their own marketing or promotional purposes, as described in SMS Communications above. Google's own use of information is described under Service providers above.",
  "## Cookies and analytics",
  "We use Google Analytics to understand how visitors use our website: which pages they view, how they found us, what kind of device and browser they use, roughly where they are, and whether they tap a phone link or a free audit button, or send a form and for which service. It sets cookies in your browser to tell one visitor from another, and sends this information to Google.",
  "If you use a computer and don't want Google Analytics to use data about your visits, you can install [Google's opt-out browser add-on](https://tools.google.com/dlpage/gaoptout).",
  "We also use Vercel Web Analytics to count page views and see which pages are popular. It does not use cookies and does not identify you personally. Vercel Speed Insights measures how fast our pages load. TTR OS counts visits and where they came from.",
  "Google reCAPTCHA loads when you come near one of our forms. It may set cookies and collect your IP address and device and browser information, to tell people from bots.",
  "When you scroll near a YouTube video on our website, your browser loads the video from YouTube. YouTube then receives technical data such as your IP address, and may set cookies or save other information in your browser. The video may start playing without sound. The player uses YouTube's privacy-enhanced mode.",
  "We keep how you found us (your first page, the referring website and campaign tags) in your browser's session storage until you close the tab, so it can be sent with your form. We do not use the Meta Pixel or any other social media company's tracking pixel on this website.",
  "You can block or delete cookies in your browser settings. The forms may not work without the reCAPTCHA check.",
  "## How long we keep information",
  "We keep form submissions for as long as we need them to work with you and for our business records. We keep SMS consent and opt-out records for as long as you are subscribed and for as long as afterwards as we need them to show that we had your consent.",
  "## Your choices",
  "- **Text messages:** reply STOP to any message to opt out, or HELP for assistance.",
  "- **Email:** use the unsubscribe link in any marketing email.",
  "- **Your information:** you can ask us to show you, correct or delete the personal information we hold about you by contacting us below. We may keep records the law requires us to keep, such as your SMS opt-out.",
  "## Security",
  "We use reputable providers and limit access to your information to people who need it. No method of sending or storing data online is completely secure, but we work to protect your information.",
  "## Children",
  "This website and our text messages are not meant for children under 13, and we do not knowingly collect their information.",
  "## Changes to this policy",
  "We may update this policy from time to time. The date at the top shows when it last changed.",
  "## Contact us about privacy",
  "Questions or requests about your privacy or your text messages? Contact us:",
  "- TTR Digital Marketing LLC (doing business as TTR Digital Marketing)",
  "- Address: 1000 Brickell Ave Ste 715, Miami, FL 33131",
  "- Email: [ttrdigitalmarketingteam@gmail.com](mailto:ttrdigitalmarketingteam@gmail.com)",
  "- Phone: [(786) 460-1311](tel:+17864601311)",
];

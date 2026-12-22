import test from "node:test";
import assert from "node:assert/strict";
import { pitchVerdict } from "../lib/spam.ts";

test("the seller pitch from Dec 17 is screened", () => {
  const message = "Hi TTR team, I saw you pair GoHighLevel with AI agents for dental practices. I'm a developer doing white-label GHL builds and integrations for agencies. Live dental demo: https://offstagebuild.com/demo/dental?ref=ttr If you ever need extra hands on builds, I'd be glad to start with one small paid test. Bogdan";
  assert.equal(pitchVerdict({ name: "Bogdan Lipatov", message }).spam, true);
});

test("a customer asking for help is not screened", () => {
  for (const message of [
    "I own a dental practice in Miami and want more new patients. Can you help with SEO and a new website?",
    "We need web design and Google Ads for our roofing company. Please call me after 3.",
    "Looking for a quote on a link to my existing site fix and a better logo",
    "",
  ]) assert.equal(pitchVerdict({ name: "Pat Smith", message }).spam, false, message);
});

test("a link in the name is screened, many links alone are delivered and marked", () => {
  const links = pitchVerdict({ message: "see http://a.com http://b.com http://c.com" });
  assert.equal(links.spam, false);
  assert.equal(links.suspect, true);
  assert.equal(pitchVerdict({ name: "http://spam.example", message: "hello" }).spam, true);
});

test("a single seller phrase with no link is let through", () => {
  assert.equal(pitchVerdict({ message: "We need a quick chat about our budget." }).spam, false);
});

test("review-selling pitches with a WhatsApp link are screened", () => {
  const message = "We are members of the GMB expert team. We can post reviews from local guides account. Our reviews never remove 100% guarantee, you only pay after complete remove. Add my WhatsApp: WhatsApp Number: +17864299301 WhatsApp link: wa.me/message/DBGX5LDPYS46M1";
  assert.equal(pitchVerdict({ name: "Karen Johanna", message }).spam, true);
  assert.equal(pitchVerdict({ message: "Can you help us get more Google reviews? https://mysite.com" }).spam, false);
});

// Made-up people and businesses. Most use this site's own words ("free audit", "our services"), which the first version of the screen counted as a pitch.
const honest = [
  ["dentist, free audit", "I would like the free audit for my site. https://www.brightharborsmiles.example"],
  ["dentist, saw our ad", "I saw your ad and I'd like the free growth audit. Our website is https://www.coralbaydental.example"],
  ["dentist, new patients", "We are a two-dentist practice and want more new patients from Google. Can you do the free SEO audit on https://palmettodental.example ?"],
  ["dentist, ranking", "How long does it take to get to the first page of Google for dental implants? Our site is www.implantsmiami.example"],
  ["dentist, services page", "We offer implants and Invisalign but our services pages get no visits. Can you help with SEO?"],
  ["dentist, reviews", "Can you help us get more Google reviews and remove bad reviews that are fake? https://www.kendallkids.example"],
  ["builder, last agency", "Our last SEO company sold us backlinks and our rankings dropped. We need someone honest. https://www.oakridgebuilders.example"],
  ["builder, portfolio", "We build custom homes. Our portfolio is at https://www.stonegatehomes.example and we need a new website that brings more leads."],
  ["builder, developer", "I am a developer in Coral Gables with 24 condos to sell. I need a website and Google Ads. Current page: https://www.gablestower.example"],
  ["builder, freelancer", "The freelancer who built our site disappeared. Please take a look at www.trueformcontracting.example and tell me what it would cost to fix."],
  ["roofer, more leads", "Need more leads for roofing in Broward. What do your lead generation services cost?"],
  ["roofer, outsource", "We want to outsource our marketing. Can we book the free audit call? https://www.sunshieldroofing.example"],
  ["spa, website and call", "I own a day spa. I came across your website and would like a quick chat about Google Ads. www.lotusdayspa.example"],
  ["spa, WhatsApp", "Please contact me on WhatsApp, it is easier for me. My spa is https://www.casabellaspa.example and I want more bookings."],
  ["spa, three locations", "We have three locations and need SEO for all of them: https://doral.serenaspa.example https://brickell.serenaspa.example https://aventura.serenaspa.example"],
  ["spa, AI agents", "Can I see a live demo of the AI agent answering calls for a med spa? https://www.glowroom.example"],
  ["spa, no request", "Free audit please. https://www.riverstonespa.example"],
  ["landscaper, no link", "We want to rank #1 on Google for pavers in Miami. Get my free audit please."],
  ["insurance agency", "My agency sells home insurance and our website is slow. Free website audit? https://www.baylineinsurance.example"],
  ["dentist, your services", "I am interested in your services for my practice, https://www.solanodental.example"],
  ["law office, plain", "Looking for a quote for website design and SEO. Please call me after 3."],
];

for (const [who, message] of honest) {
  test(`a real request is never dropped: ${who}`, () => assert.equal(pitchVerdict({ name: "Pat Smith", message }).spam, false, message));
}

const pitches = [
  ["white-label developer", "Hi TTR team, I saw you pair GoHighLevel with AI agents. I'm a developer doing white-label builds and integrations for agencies. Live demo: https://buildbench.example/demo If you ever need extra hands, I'd be glad to start with one small paid test."],
  ["review seller", "We are GMB expert team. We can post reviews from local guides account. Our reviews never remove, 100% guarantee, you only pay after complete. Add my WhatsApp: wa.me/message/XXXX"],
  ["free audit offer", "Hello, I noticed your website has some SEO errors. We offer a free website audit of your site and can put you on the first page of Google. Reply for the report: https://rankrocket.example"],
  ["link seller", "Hi, we sell high DA backlinks and guest post placements on real sites. Price list: https://linkdepot.example"],
  ["offshore SEO", "Dear Sir, we are an offshore SEO company. Our team of 60 can increase your traffic and rank your website at low cost. Can we schedule a 15 minute call?"],
  ["guest post", "I am a writer and I would like to publish a guest post on your blog with one link to my client. My portfolio: https://wordsmith.example"],
  ["web designer", "Hi, I was looking at your website and I can help you with a modern redesign. I'm a freelance designer. See https://pixelfox.example"],
  ["outsourcing", "Do you have overflow work? We are a white label agency partner, we specialize in SEO and web development for agencies. Happy to share our portfolio."],
  ["lead seller", "We help agencies like yours boost your sales with cold email. Are you available for a quick call this week? https://inboxhero.example"],
  ["partnership", "I have a partnership opportunity for your agency. Our services include video editing and content at reseller prices. Would you be open to a quick chat?"],
];

for (const [who, message] of pitches) {
  test(`a sales pitch is dropped: ${who}`, () => assert.equal(pitchVerdict({ name: "Sam Seller", message }).spam, true, message));
}

test("customers who use a seller's words about themselves, or about someone else, still reach us", () => {
  for (const message of [
    "I've been looking for agencies like yours that understand dentists. Please call me after 4.",
    "I'm a freelance makeup artist and my site gets no bookings. https://www.lenabeauty.example",
    "Our last SEO company did guest posts and backlinks and our rankings dropped. Someone honest would be nice.",
    "We sell our own white label skincare line at the spa and nobody finds it online. https://www.riverstonespa.example",
    "Our last agency got caught posting paid testimonials. https://www.oakridgebuilders.example",
    "We provide home care, our website design is from 2016. https://www.stillwatercare.example",
    "Someone told me 'we can rank your website on the first page of Google in 30 days'. Is that real?",
    "I'm not an SEO expert but our site is nowhere on Google. https://www.oakridgebuilders.example",
    "We are paying an SEO company $2,000 a month and see nothing. https://www.oakridgebuilders.example",
    "We are using an SEO company that buys backlinks and nothing improves.",
    "We offer roofing and need SEO. https://www.sunshieldroofing.example",
    "I keep getting calls that say 'we can rank your website on the first page of Google in 30 days'. https://www.solanodental.example",
    "Your page says 'grow your business' with AI agents. Does that work for a small law firm? https://www.baylinelaw.example",
    "We build custom homes in Pinecrest. Happy to share our portfolio: https://www.stonegatehomes.example",
    "Please add my WhatsApp, 305-555-0142, it's easier than email. https://www.casabellaspa.example",
    "My nephew built the site and I can put you in touch with him. https://www.trueformcontracting.example",
    "We're a PR firm and our clients keep asking for SEO. Would you be our white label partner? https://www.northshorepr.example",
    "We want to show up on Google Maps. We help our patients smile, https://www.brightharborsmiles.example",
  ]) assert.equal(pitchVerdict({ message }).spam, false, message);
});

test("line breaks inside a phrase do not hide a pitch", () => {
  assert.equal(pitchVerdict({ message: "We can boost\nyour   sales with overflow\nwork. https://inboxhero.example" }).spam, true);
});

test("asking for our free audit is not even marked", () => {
  for (const message of [
    "I would like the free audit for my site. https://www.brightharborsmiles.example",
    "Free audit please. https://www.riverstonespa.example",
    "Get my free growth audit. www.lotusdayspa.example",
    "I am interested in your services for my practice, https://www.solanodental.example",
  ]) assert.deepEqual(pitchVerdict({ message }), { spam: false, suspect: false, reason: "" }, message);
});

test("a message that could be either is delivered and marked", () => {
  const v = pitchVerdict({ message: "Our agency specialises in home care, we offer live-in carers. https://www.stillwatercare.example" });
  assert.equal(v.spam, false);
  assert.equal(v.suspect, true);
  assert.match(v.reason, /our agency/);
});

test("someone who asks for help is never dropped, even with a seller's phrase", () => {
  const v = pitchVerdict({ message: "Do you do white label SEO? We need a partner for our clients. https://www.northshoredesign.example" });
  assert.equal(v.spam, false);
  assert.equal(v.suspect, true);
});

test("awkward but honest messages with two seller's phrases are delivered and marked", () => {
  for (const message of [
    "Are you open to white label SEO? We are a web design agency with 30 clients.",
    "We are a web design company in Queens. Interested in white label SEO for our clients.",
    "Our old agency bought dofollow links from DA 50 sites. Is that why we dropped? https://x.example",
    "My rankings fell after our vendor bought dofollow links from DA 50 sites. Interested in the audit. https://x.example",
    "Yes to the free audit of your website offer, and please grow your business plan pricing too",
    "Your homepage headline (grow your business) and the button (increase your leads) overlap on my phone.",
    "I'm on your reseller plan pricing page and the link is broken. Also is white label development included?",
    'Saw your ad: "We can help you get more patients. Free audit of your website." Yes please! https://brightsmiles.example',
    "I am an SEO specialist with five years of experience applying for a position on your team. My portfolio is https://ana.example",
    "I'm a reporter covering cold email. Interested in a comment on link building scams, DA 50 sites and dofollow links.",
  ]) {
    const v = pitchVerdict({ message });
    assert.equal(v.spam, false, message);
    assert.equal(v.suspect, true, message);
  }
});

test("a seller who writes 'interested in', 'open to' or 'yes' is still dropped", () => {
  for (const message of [
    "Are you interested in high DA backlinks? We offer link building from $50.",
    "Interested in white label SEO? We are a white label agency and work under your brand.",
    "Are you open to white label SEO? We are a white label SEO company and work under your brand.",
    "I'm interested in a guest post on your blog, dofollow link, what is the price?",
    "We are interested in partnering with your agency. We offer white label SEO under your brand. https://a.example",
    "I'm very interested in helping you increase your traffic. We offer SEO.",
    "Just reply yes please and we can rank your website. We offer SEO at low cost.",
    "Your rankings dropped? We can help you. We offer SEO and link building.",
  ]) assert.equal(pitchVerdict({ message }).spam, true, message);
});

test("the reason never repeats a sender's name, number or link, because it is logged", () => {
  const { reason } = pitchVerdict({ message: "I am Ana Diaz, no: I am ana diaz seo expert. Free ana audit of your site. WhatsApp https://wa.me/13055550142" });
  assert.equal(reason, "pitch: i am \u2026 seo expert, free \u2026 audit of your site, whatsapp, wa.me");
  assert.equal(pitchVerdict({ message: "Text me at wa.me/13055550142 or https://ana.example" }).reason, "wa.me, 1 link");
});

import type { Faq, Step } from "@/lib/content";
import type { MockupKind } from "@/components/mockups/ServiceMockups";

/* Industry (niche) page copy. Fallbacks until Phase 4 moves them to Sanity. */

export type IndustryPage = {
  slug: string;
  name: string;
  seo: { title: string; description: string };
  eyebrow: string;
  heading: string;
  intro: string;
  mockup: MockupKind;
  painsHeading: string;
  pains: Step[];
  systemHeading: string;
  systemIntro: string;
  system: { slug: string; why: string }[];
  trades?: { name: string; text: string }[];
  /** Small heading over the trades grid. */
  tradesHeading?: string;
  /** Longer sections on what is particular to this kind of business. */
  detail?: { eyebrow: string; heading: string; sections: { heading: string; paragraphs: string[] }[] };
  /** Work we have done for clients of this kind. Facts only, no client names or numbers. */
  experience?: { eyebrow: string; heading: string; text: string; items: string[] };
  /** Line under "What working together looks like." Left out, the shared one shows. */
  monthIntro?: string;
  month: Step[];
  proofPlaceholder: string;
  faqs: Faq[];
  ctaHeading: string;
};

export const industryPages: IndustryPage[] = [
  {
    slug: "dental-marketing",
    name: "Dental marketing",
    seo: {
      title: "Dental Marketing Agency | More New Patients | TTR",
      description:
        "Dental marketing that brings new patients: local SEO, AI search, Google Ads, Meta Ads and fast follow up with GoHighLevel. Free practice audit.",
    },
    eyebrow: "Dental marketing",
    heading: "Dental marketing that brings more new patients to your chair.",
    intro:
      "We help dental practices attract the patients they want, from new families to implant and cosmetic cases. We get your practice found on Google, Maps and AI search, run ads for the treatments you want more of, and make sure every call and form gets a fast reply so more of those leads book.",
    mockup: "ai-answer",
    painsHeading: "Sound familiar?",
    pains: [
      { title: "Not enough new patients", text: "Your schedule has gaps, and most new patients find a competitor first on Google or Maps." },
      { title: "Ads that cost too much", text: "Clicks are expensive and many leads never book. Spend goes to broad terms instead of the treatments you want." },
      { title: "Missed calls and slow follow up", text: "The front desk is busy with patients. Leads wait hours for a reply and book somewhere else." },
      { title: "Invisible in AI answers", text: "Patients ask ChatGPT and Google's AI for a trusted dentist nearby. Thin websites and few reviews do not get mentioned." },
    ],
    systemHeading: "The TTR system for dental practices.",
    systemIntro: "Six services that work together, each with a clear job. Most practices start with two or three and add more as they grow.",
    system: [
      { slug: "seo", why: "Rank for \"dentist near me\" and your key treatments, and win a spot in the map pack." },
      { slug: "search-everywhere-optimization", why: "Get recommended when patients ask AI tools for a dentist or a specialist nearby." },
      { slug: "google-ads", why: "Treatment-specific campaigns for implants, Invisalign and emergency visits, each with its own page." },
      { slug: "meta-ads", why: "New patient offers and reactivation campaigns for past patients on Facebook and Instagram." },
      { slug: "gohighlevel-crm", why: "Instant replies, reminders that cut no-shows and review requests after every visit." },
      { slug: "ai-agents", why: "Answer after-hours questions and book consults while the front desk focuses on patients." },
    ],
    month: [
      { title: "Every week", text: "Ads checked and tuned, with spend moved toward the treatments that actually book." },
      { title: "Every month", text: "New content, like a treatment page or an FAQ, that answers what patients ask before they call." },
      { title: "Every visit", text: "Google Business Profile updates and an automatic review request after appointments." },
      { title: "Every lead", text: "Follow up reviewed: response times, missed calls and how many leads booked." },
      { title: "Month end", text: "A plain-English report and a short call on what worked and what comes next." },
    ],
    proofPlaceholder: "[DENTAL CLIENT RESULT]",
    faqs: [
      {
        question: "Do you work with single-location and multi-location practices?",
        answer: "Yes. We work with solo practices and groups. Each location gets its own Google Business Profile work and local pages.",
      },
      {
        question: "Can you help with patient reviews?",
        answer: "Yes. We set up automatic review requests after visits, which builds trust and helps your local rankings.",
      },
      {
        question: "Which treatments do you market?",
        answer: "Whatever your practice wants more of. Common ones are new patient exams, implants, Invisalign, veneers, emergency visits and cosmetic dentistry.",
      },
      {
        question: "Do you build treatment landing pages?",
        answer:
          "Yes. Each key treatment gets its own fast page with clear details, reviews and an easy way to call or book, which helps both ads and SEO.",
      },
      {
        question: "How do you track new patients, not just leads?",
        answer:
          "We connect calls and forms to GoHighLevel and, where your setup allows, track which leads booked. You see calls, booked appointments and where they came from.",
      },
      {
        question: "Do you work with specialty practices?",
        answer:
          "Yes. The same approach works for orthodontists, oral surgeons and other specialists, with campaigns built around the treatments and referral sources that matter to you.",
      },
    ],
    ctaHeading: "Ready to fill your schedule with new patients?",
  },
  {
    slug: "home-services-marketing",
    name: "Home services marketing",
    seo: {
      title: "Home Services Marketing for HVAC, Plumbing, Roofing | TTR",
      description:
        "Marketing for home service companies: local SEO, Local Services Ads, Google Ads, Meta Ads and missed-call text back. More calls and booked jobs.",
    },
    eyebrow: "Home services marketing",
    heading: "Home services marketing that keeps your crews booked.",
    intro:
      "We help HVAC, plumbing, roofing, electrical, landscaping, cleaning and other home service companies get more calls from homeowners nearby and book more of them into real jobs. That means winning the map pack, running ads that ring the phone and answering every call, even when your team is out on a job.",
    mockup: "ads",
    painsHeading: "Sound familiar?",
    pains: [
      { title: "Slow seasons and empty days", text: "Work comes in waves. One month you are turning jobs away, the next the schedule has gaps." },
      { title: "Paying for bad leads", text: "Shared leads from lead sellers and wasted clicks cost money and rarely turn into jobs." },
      { title: "Calls missed in the field", text: "Your team is on a roof or under a sink. Calls go to voicemail and the homeowner calls the next company." },
      { title: "Losing to bigger brands", text: "National brands and lead sellers crowd the results. A strong local presence wins jobs in your own area." },
    ],
    systemHeading: "The TTR system for home service companies.",
    systemIntro: "Six services that work together, each with a clear job. Most companies start with the map pack and ads, then add follow up automation.",
    system: [
      { slug: "seo", why: "Win the map pack in your service area for urgent searches like \"AC repair near me\"." },
      { slug: "google-ads", why: "Search and Local Services Ads that put you in front of people who need help right now." },
      { slug: "meta-ads", why: "Seasonal offers like AC tune-ups, roof inspections or gutter cleaning to fill slow weeks." },
      { slug: "search-everywhere-optimization", why: "Get named when homeowners ask AI tools who to call for a leak, an outage or a repair." },
      { slug: "gohighlevel-crm", why: "Missed call text back, estimate follow ups and review requests after every job." },
      { slug: "ai-agents", why: "Pick up calls and book visits while your team is on a job, day or night." },
    ],
    trades: [
      { name: "HVAC", text: "AC repair, installs and maintenance plans." },
      { name: "Plumbing", text: "Emergency calls, water heaters and drains." },
      { name: "Roofing", text: "Repairs, inspections and replacements." },
      { name: "Electrical", text: "Repairs, panels and EV chargers." },
      { name: "Landscaping", text: "Maintenance contracts and installs." },
      { name: "Cleaning", text: "Recurring home and commercial cleaning." },
      { name: "Pest control", text: "One-time treatments and service plans." },
      { name: "Pool service", text: "Weekly service and repairs." },
    ],
    month: [
      { title: "Every week", text: "Ads and Local Services Ads tuned, with budget moved to the jobs and areas that pay best." },
      { title: "Every month", text: "New service or area pages and Google Business Profile posts with real job photos." },
      { title: "Every job", text: "An automatic review request, so your rating keeps climbing in the map pack." },
      { title: "Every call", text: "Missed calls get an instant text back, and we review response times and booking rates." },
      { title: "Month end", text: "A plain-English report on calls, booked jobs and cost per lead, by channel." },
    ],
    proofPlaceholder: "[HOME SERVICES CLIENT RESULT]",
    faqs: [
      {
        question: "Which home service businesses do you work with?",
        answer: "HVAC, plumbing, roofing, electrical, landscaping, cleaning, pest control, pool service, remodeling and similar local service companies.",
      },
      {
        question: "Do you manage Google Local Services Ads?",
        answer: "Yes. For many home service businesses they are one of the best lead sources, and we manage them with your other campaigns.",
      },
      {
        question: "Can you help us get more reviews?",
        answer: "Yes. We set up automatic review requests after each job, which builds trust and helps you rank in Google Maps.",
      },
      {
        question: "Can you help in the slow season?",
        answer:
          "Yes. We plan seasonal campaigns ahead of slow months, like maintenance offers, and use Meta Ads plus text and email to past customers to fill the schedule.",
      },
      {
        question: "How do I know which calls came from marketing?",
        answer: "We set up call tracking numbers and connect them to GoHighLevel, so you can see calls by channel and which ones turned into booked jobs.",
      },
      {
        question: "Do you sell shared leads?",
        answer: "No. We build your own lead flow from your website, your Google presence and your ads, so the leads come only to you.",
      },
    ],
    ctaHeading: "Ready to keep your crews busy?",
  },
  {
    slug: "day-spa-marketing",
    name: "Day spa marketing",
    seo: {
      title: "Day Spa Marketing Agency for Your Quiet Days | TTR",
      description:
        "Marketing for day spas and massage studios. Website, Google, ads, social and email, aimed at the days you still have room. Free audit.",
    },
    eyebrow: "Day spa marketing agency",
    heading: "Day spa marketing for the days you still have room.",
    intro:
      "You probably don't need help selling a Saturday in December. A Tuesday afternoon in September is harder. We can run your website, Google listing, ads, posts and emails, and we start with the hours that you can still sell.",
    mockup: "spa-week",
    painsHeading: "Sound familiar?",
    pains: [
      { title: "Full weekends, empty weekdays", text: "Saturday is booked out. On Tuesday your therapists are waiting for guests." },
      { title: "Deal guests who never return", text: "A discount site fills the room once. The next visit goes to whoever has the next deal." },
      { title: "The same calls all day", text: "Are you open on the holiday? Do I need an appointment? How late can I cancel? The guest standing at the desk has to wait while someone answers." },
      { title: "Posts, but no idea if they work", text: "The photos get likes. You can't tell if they bring in bookings." },
    ],
    detail: {
      eyebrow: "What's different about a spa",
      heading: "Six things to get right first.",
      sections: [
        {
          heading: "Spend on the days that have room",
          paragraphs: [
            "Before we touch an ad, we ask which days and hours you can still sell. If Saturday is already full, you'd be paying for guests that you have to turn away.",
            "So the quiet Tuesday gets the ad, the Monday email goes to people who've been before, and the weekend mostly sells itself.",
          ],
        },
        {
          heading: "Do the math before you run a deal",
          paragraphs: [
            "Say a $120 massage sells for $60, and the deal site keeps half. You get $30. If the therapist earns $45 for that hour, you've paid $15, plus the laundry, to meet one guest. If the therapist was on shift with nobody to see, the math looks better.",
            "That can still be worth it if enough of them come back at full price. Put in your own numbers. If you can't tell who came back, start there, before the next deal.",
          ],
        },
        {
          heading: "Treat gift cards as two campaigns",
          paragraphs: [
            "The person who buys a gift card usually isn't the person who uses it. The first campaign sells the card before the holidays, Valentine's Day and Mother's Day.",
            "The second is easy to forget. It brings the new guest in during a quiet week, and gives them a reason to come back once the card is spent.",
          ],
        },
        {
          heading: "Give one answer everywhere",
          paragraphs: [
            "Holiday hours, what a visit includes, how late someone can cancel. If your website says one thing and the front desk says another, a guest finds out at the door, and may write a review about it.",
            "Put your rules on one written sheet, with a date on it. Then check the website, the Google listing, the posts and whoever answers the phone against it, above all before a holiday.",
          ],
        },
        {
          heading: "Be careful with photos",
          paragraphs: [
            "People come to you to be left alone, often in a robe. A photo with a stranger in the background can cost you more than it brings in.",
            "Pictures of the rooms, taken in good light, are usually enough. Anyone who can be recognized in a picture should have agreed to it first.",
          ],
        },
        {
          heading: "Count what really happened",
          paragraphs: [
            "A gift card sold online is a sale. A question on the phone is an inquiry. A tap on Call in your Google listing is only a tap. It doesn't show whether anyone answered.",
            "Whoever does your marketing, ask to see each one under its own name.",
          ],
        },
      ],
    },
    systemHeading: "What we can run for your spa.",
    systemIntro: "You don't need all six. Start with what guests already see: the Google listing, the website and the hours on both. We can also write and send emails to your past guests.",
    system: [
      { slug: "seo", why: "Show up on Google and on the map when someone nearby searches for a massage, a facial or a day spa." },
      { slug: "website-design", why: "Prices, hours and rules that a guest can find on a phone in a few seconds, and an easy way to buy or book." },
      { slug: "google-ads", why: "Search and video ads for people close enough to come, aimed at the visits you want more of." },
      { slug: "meta-ads", why: "Facebook and Instagram ads for a weekday offer, a new treatment or a gift card, shown to people near you." },
      { slug: "social-media-marketing", why: "Posts planned ahead, so that nobody at the desk has to think of one. You see each post before it goes out." },
      { slug: "ai-agents", why: "An AI phone assistant for the questions you answer all day, set up with your own rules. For the rest, it tells callers how to reach you." },
    ],
    tradesHeading: "Who this is for",
    trades: [
      { name: "Day spas", text: "Massage, body and skin treatments under one roof." },
      { name: "Massage studios", text: "A few rooms, and therapists' hours to fill." },
      { name: "Facial and skin care", text: "Guests you'd like to see again in a month or so." },
      { name: "Nails, brows and waxing", text: "Regulars, and the gaps between them." },
    ],
    experience: {
      eyebrow: "Spa experience",
      heading: "What we've done for day spas.",
      text: "We've worked with a day spa since 2021, and we work with two today. We don't name them here. This is the work that we've done for one or both of them:",
      items: [
        "Websites, hosting and updates",
        "Google search and Google listings",
        "Facebook and Instagram posts",
        "Email to past guests",
        "Facebook and Instagram ads",
        "Google and YouTube ads",
        "Holiday and gift card campaigns",
        "An AI phone assistant for common questions",
      ],
    },
    monthIntro: "You tell us which days have room. We plan the month around them.",
    month: [
      { title: "Before the month", text: "You tell us what has room and what's changing. We plan posts, emails and ads around it." },
      { title: "Your yes", text: "You see each post and email before it goes out, and you can change or stop any of them." },
      { title: "Every week", text: "We look at what your ads cost and what came of them. Your budget changes only when you say so." },
    ],
    proofPlaceholder: "[DAY SPA CLIENT RESULT]",
    faqs: [
      {
        question: "Do you work with medical spas?",
        answer:
          "This page is about day spas. A medical spa treats patients, so the rules on claims, photos and health information are stricter. If you run one, tell us when you call, because the work is planned differently.",
      },
      {
        question: "What does day spa marketing cost?",
        answer:
          "It depends on how much you need. A massage studio with three rooms and a spa with twenty aren't the same job. After the free audit you get a plan and a quote, before you decide anything. Ad spend is separate, and you pay it straight to Google or Meta.",
      },
      {
        question: "Do I have to sign a long contract?",
        answer: "No. Our spa work runs month to month. The notice period is in the agreement, and we explain it before you sign.",
      },
      {
        question: "Who owns the website, the ad accounts and the guest list?",
        answer:
          "The ad accounts and the guest list are yours. So is a website that we build for you, once it's paid for. Have that written into the agreement before you start, with us or with anyone else, and make sure that you can sign in to each one yourself.",
      },
      {
        question: "Should I stop using Groupon?",
        answer:
          "Not before you've done the math. Take what you keep from each deal, subtract what the visit costs you, and look at how many of those guests came back at full price. If you don't know the last number, finding it out comes first.",
      },
      {
        question: "Will it work with my booking software?",
        answer:
          "Tell us which one you use, and we'll check what it can do before we promise anything. At the least, your website, ads and emails can send guests straight to your booking page.",
      },
      {
        question: "Most of our guests just walk in. How will we know what works?",
        answer:
          "You won't be able to trace every guest, and we won't pretend that you can. What can be counted is online bookings and gift cards, calls, and direction requests on Google, each on its own. Set those next to how busy the desk was on the same days last year.",
      },
    ],
    ctaHeading: "Which days would you like to fill?",
  },
];

export const getIndustryPage = (slug: string) => industryPages.find((p) => p.slug === slug) ?? null;

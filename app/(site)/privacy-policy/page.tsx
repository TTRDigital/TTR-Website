import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/content";
import type { CmsPage } from "@/lib/pages";
import { legalBody } from "@/lib/legal-text";
import { PRIVACY_UPDATED, privacyIntro, privacyLines, privacySeo } from "@/lib/data/privacy-policy";
import { LegalTemplate } from "@/components/sections/LegalTemplate";

export const revalidate = 300;

export const metadata = pageMetadata({
  ...privacySeo,
  path: "/privacy-policy",
  ogTitle: "Privacy Policy",
  eyebrow: "Legal",
});

const page: CmsPage = {
  title: "Privacy Policy",
  heading: "Privacy Policy",
  intro: privacyIntro,
  body: legalBody(privacyLines),
  seo: privacySeo,
  updatedAt: new Date(PRIVACY_UPDATED).toISOString(),
};

export default async function Page() {
  return <LegalTemplate page={page} fallbackTitle="Privacy Policy" href="/privacy-policy" settings={await getSiteSettings()} />;
}

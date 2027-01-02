import { schemaByPage } from "@/lib/seo-overrides";
import { ReplacedOr, UnlessReplaced } from "@/components/ui/Replaced";

/** Structured data from seo/overrides.json, by page. Empty while the file has none, and then nothing below changes. */
const replaced = schemaByPage();
const replacedPages = Object.keys(replaced);

/** Renders a JSON-LD block, escaped so content can never close the tag. */
function Block({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** A block the site makes itself. It stays off a page whose structured data comes from seo/overrides.json, so nothing is listed twice. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const block = <Block data={data} />;
  return replacedPages.length ? <UnlessReplaced pages={replacedPages}>{block}</UnlessReplaced> : block;
}

/**
 * The layout's site block, printed on every page. On a page whose structured data comes from seo/overrides.json, the
 * file's data is printed here instead (the page's other blocks stay off, see JsonLd).
 */
export function SiteJsonLd({ data }: { data: Record<string, unknown> }) {
  const block = <Block data={data} />;
  return replacedPages.length ? <ReplacedOr pages={replaced}>{block}</ReplacedOr> : block;
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

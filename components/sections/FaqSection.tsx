import Link from "next/link";
import type { Faq } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { JsonLd, faqPageSchema } from "@/components/ui/JsonLd";

/** Light FAQ section with FAQPage schema. Used on every page that has FAQs. */
export function FaqSection({
  data,
  phone,
  phoneHref,
  collapsed = false,
  id,
  messageHref = "/contact",
}: {
  data: { eyebrow: string; heading: string; items: Faq[] };
  phone: string;
  phoneHref: string;
  /** Start with every answer closed (default: the first one is open). */
  collapsed?: boolean;
  /** Optional anchor id on the section (for in-page links). */
  id?: string;
  /** Where "send us a message" goes (default: the contact page). */
  messageHref?: string;
}) {
  return (
    <section id={id} aria-labelledby="faq-title" data-surface="light" className="surface-light section-pad relative">
      <JsonLd data={faqPageSchema(data.items)} />
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={data.eyebrow} title={data.heading} light />
          <p data-reveal className="mt-6 text-ink-body">
            Still have a question?{" "}
            <a href={phoneHref} data-track="click_to_call" className="link-underline font-medium text-ink-text">
              Call {phone}
            </a>{" "}
            or{" "}
            {messageHref.startsWith("#") ? (
              <a href={messageHref} className="link-underline font-medium text-ink-text">
                send us your details
              </a>
            ) : (
              <Link href={messageHref} className="link-underline font-medium text-ink-text">
                send us a message
              </Link>
            )}
            .
          </p>
        </div>
        <div className="lg:col-span-8">
          <FaqAccordion items={data.items} light collapsed={collapsed} />
        </div>
      </div>
    </section>
  );
}

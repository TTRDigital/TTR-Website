import type { PortableTextBlock } from "@portabletext/react";
import type { AdditionSection } from "@/lib/page-addition";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DarkBody } from "@/components/sections/DarkBody";

/**
 * Sections a published TTR OS page addition adds to a page (lib/page-addition.ts, TTR-6092), drawn in the site's own long-form layout
 * (the service pages' "Why it matters" block: heading on the left, words on the right). No new design. Nothing renders without one.
 */
export function AddedSections({ sections }: { sections: AdditionSection[] }) {
  if (!sections.length) return null;
  return (
    <>
      {sections.map((s, i) => (
        <section key={s.key} aria-labelledby={`added-${i}-title`} className="section-pad relative border-t border-line">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading id={`added-${i}-title`} title={s.heading} />
            </div>
            <div className="lg:col-span-7 lg:col-start-6" data-reveal>
              {s.body.length ? <DarkBody value={s.body as unknown as PortableTextBlock[]} /> : null}
              {s.bullets.length ? (
                <ul className="measure mt-4 list-disc space-y-2 pl-6 text-body marker:text-violet-300">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

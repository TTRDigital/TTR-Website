import type { PortableTextBlock } from "@portabletext/react";

/** One portable text block from a line with **bold** and [label](url). */
function block(text: string, key: () => string, style = "normal", listItem?: "bullet"): PortableTextBlock {
  const children: { _type: "span"; _key: string; text: string; marks: string[] }[] = [];
  const markDefs: { _type: "link"; _key: string; href: string }[] = [];
  const span = (t: string, marks: string[] = []) => {
    if (t) children.push({ _type: "span", _key: key(), text: t, marks });
  };
  let last = 0;
  for (const m of text.matchAll(/\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g)) {
    span(text.slice(last, m.index));
    if (m[1]) span(m[1], ["strong"]);
    else {
      const k = key();
      markDefs.push({ _type: "link", _key: k, href: m[3] });
      span(m[2], [k]);
    }
    last = m.index + m[0].length;
  }
  span(text.slice(last));
  return { _type: "block", _key: key(), style, markDefs, children, ...(listItem ? { listItem, level: 1 } : {}) };
}

/** Rich text from plain lines: "## " is a heading, "- " a bullet, anything else a paragraph. */
export function legalBody(lines: string[]): PortableTextBlock[] {
  let n = 0;
  const key = () => `l${(n++).toString(36)}`;
  return lines.map((l) => (l.startsWith("## ") ? block(l.slice(3), key, "h2") : l.startsWith("- ") ? block(l.slice(2), key, "normal", "bullet") : block(l, key)));
}

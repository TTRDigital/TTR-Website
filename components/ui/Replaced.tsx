"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type Data = Record<string, unknown> | Record<string, unknown>[];

/** The page's address in one form: the same rule as pageKey in lib/seo-overrides.ts. */
const useKey = () => `/${(usePathname() ?? "/").replace(/^\/+|\/+$/g, "")}`;

/**
 * For pages whose structured data comes from seo/overrides.json (only used once the file has some). The blocks here are
 * in the layout or in sections that don't know the page's address on the server, so the address is read here.
 */

/** A block the site makes itself: left off a listed page. */
export function UnlessReplaced({ pages, children }: { pages: string[]; children: ReactNode }) {
  return pages.includes(useKey()) ? null : children;
}

/** The layout's block: on a listed page, the file's structured data is printed in its place. */
export function ReplacedOr({ pages, children }: { pages: Record<string, Data>; children: ReactNode }) {
  const data = pages[useKey()];
  return data ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} /> : children;
}

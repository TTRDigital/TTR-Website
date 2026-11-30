import { draftMode } from "next/headers";

/** TTR OS editing bar (the "Edit this page" chat). Its host must stay allowed in the CSP in next.config.ts. */
export const REVIEW_BAR_SRC = "https://ttr-portal.vercel.app/api/site/notes/bar";

async function draftsOn(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    // Outside a request (build time) draftMode() is unavailable, so it counts as off.
    return false;
  }
}

/**
 * Loads the TTR OS editing bar only for reviewers: on a draft preview opened through a signed /api/preview link
 * (Draft Mode cookie), or anywhere on a Vercel preview deployment. Normal visitors on production get nothing.
 */
export async function ReviewBar() {
  const show = process.env.VERCEL_ENV === "preview" || (await draftsOn());
  if (!show) return null;
  return <script defer src={REVIEW_BAR_SRC} />;
}

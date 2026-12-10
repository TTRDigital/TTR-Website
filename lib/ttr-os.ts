// TTR OS public site endpoints. The site key is public: it ships in the tracker tag on every page.
// "off" in NEXT_PUBLIC_TTR_SITE_KEY turns the tracker (and the Growth form's delivery) off.
export const TTR_SITE_KEY =
  process.env.NEXT_PUBLIC_TTR_SITE_KEY === "off" ? "" : process.env.NEXT_PUBLIC_TTR_SITE_KEY || "IVtje4aMphQnc_SHTXgQdQ";
export const TTR_OS_ORIGIN = "https://portal.ttrdigitalmarketing.com";
export const TTR_SCRIPT_SRC = `${TTR_OS_ORIGIN}/api/site/script/5a23a7758595`;
/** Public form endpoint. The tracker posts every site form here; the Growth form posts here itself. */
export const TTR_FORM_ENDPOINT = `${TTR_OS_ORIGIN}/api/site/form`;

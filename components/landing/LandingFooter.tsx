import { Phone } from "lucide-react";
import { legalName } from "@/lib/site";

/** Minimal footer for standalone landing pages: legal links (new tab) and the phone only. */
export function LandingFooter({ phone, phoneHref }: { phone: string; phoneHref: string }) {
  return (
    <footer className="border-t border-line pb-[calc(88px+env(safe-area-inset-bottom))] md:pb-0">
      <div className="container-page flex flex-col gap-4 py-8 text-small text-meta sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {legalName}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-hi">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-hi">
              Terms
            </a>
          </li>
          <li>
            <a href={phoneHref} data-track="click_to_call" className="inline-flex min-h-11 items-center gap-2 hover:text-hi">
              <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {phone}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

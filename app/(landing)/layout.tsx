import "../globals.css";
import { LandingShell } from "@/components/landing/LandingShell";
import { ReviewBar } from "@/components/preview/ReviewBar";

/** Standalone landing pages: no site menu, breadcrumb or site footer, so visitors stay on the offer. */
export default function LandingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <LandingShell>{children}</LandingShell>
      <ReviewBar />
    </>
  );
}

import "../globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { ReviewBar } from "@/components/preview/ReviewBar";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      <ReviewBar />
    </>
  );
}

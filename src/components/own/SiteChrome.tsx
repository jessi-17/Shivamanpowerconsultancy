"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/own/Footer";
import CookieBanner from "@/components/own/CookieBanner";
import LeadPopup from "@/components/own/LeadPopup";
import FloatingCTA from "@/components/own/FloatingCTA";
import MobilePageEnhancer from "@/components/own/MobilePageEnhancer";

// Homepage redesign preview: the regular footer and cookie banner, but no
// lead popup / floating CTA bar / bottom enhancer (the WhatsApp button from
// WhatsAppWidget, mounted in app/layout.tsx, stays as the single floating action).
const SIMPLE_CHROME_PATHS = ["/homedemo"];

const NO_CHROME_PATHS = ["/offer", "/current-demands", "/admin"];

// Home already renders MobileCredibilityTop / MobileVisitUs / MobileInlineCta
// inline within the page, so we skip the global enhancer there to avoid
// duplication. Every other public page gets the bottom credibility block.
const NO_ENHANCER_PATHS = ["/"];

export default function SiteChrome() {
  const pathname = usePathname();
  const hide = NO_CHROME_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"));

  if (hide) return null;

  if (SIMPLE_CHROME_PATHS.includes(pathname)) {
    return (
      <>
        <Footer />
        <CookieBanner />
      </>
    );
  }

  const showEnhancer = !NO_ENHANCER_PATHS.includes(pathname);

  return (
    <>
      {showEnhancer && <MobilePageEnhancer />}
      <Footer />
      <CookieBanner />
      <LeadPopup />
      <FloatingCTA />
    </>
  );
}

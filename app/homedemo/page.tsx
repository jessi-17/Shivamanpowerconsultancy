import type { Metadata } from "next";
import { readPublicFile as readCredibility } from "../api/admin/credibility/store";
import styles from "@/components/own/homedemo/homedemo.module.css";
import { fontVars } from "@/components/own/homedemo/fonts";
import { yearsInBusiness } from "@/components/own/homedemo/contact";
import DemoHeader from "@/components/own/homedemo/DemoHeader";
import DemoHero from "@/components/own/homedemo/DemoHero";
import TrustStrip from "@/components/own/homedemo/TrustStrip";
import Countries from "@/components/own/homedemo/Countries";
import Proof from "@/components/own/homedemo/Proof";
import RealVideos from "@/components/own/homedemo/RealVideos";
import ContactSection from "@/components/own/homedemo/ContactSection";
import WhyUs from "@/components/own/homedemo/WhyUs";
import Steps from "@/components/own/homedemo/Steps";
import Reviews from "@/components/own/homedemo/Reviews";
import EmployerBand from "@/components/own/homedemo/EmployerBand";
import Faq, { faqJsonLd } from "@/components/own/homedemo/Faq";

// Preview page: keep it out of Google until it replaces the homepage.
// When it does, use: title "Manpower Consultancy in Punjab | Govt-Licensed Since 2002",
// canonical "/", and remove `robots`.
export const metadata: Metadata = {
  title: { absolute: "Homepage demo | Shiva Travel & Manpower Consultants" },
  description: "Preview of the redesigned Shiva Travel & Manpower Consultants homepage.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: null },
};

// Refresh the visa photos every 5 minutes (edited in /admin).
export const revalidate = 300;

export default async function HomeDemo() {
  const credibility = await readCredibility();

  return (
    <div className={`${styles.page} ${fontVars}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <DemoHeader years={yearsInBusiness()} />
      <main id="demo-main" tabIndex={-1}>
        <DemoHero />
        <TrustStrip />
        {/* Live job listings live on the jobs pages; the homepage sends people there by country */}
        <Countries />
        <Proof stamps={credibility.visaStamps} />
        <RealVideos />
        <WhyUs years={yearsInBusiness()} />
        <Steps />
        <Reviews />
        <EmployerBand />
        <Faq />
        {/* call-back form + office details (replaced the separate "Visit our office" section) */}
        <ContactSection />
      </main>
    </div>
  );
}

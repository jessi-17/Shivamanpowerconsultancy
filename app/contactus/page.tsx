import type { Metadata } from "next";
import ContactUsPage from "@/components/own/ContactUsPage";
import { breadcrumbJsonLd } from "../_lib/breadcrumb";

export const metadata: Metadata = {
  title: { absolute: "Contact Best Travel Agent in Nakodar | +91 98148-20432" },
  description: "Visit our Nakodar office at Golden Avenue, Jalandhar Road. Call +91 98148-20432. Walk in Mon–Sat, 9 AM–6:30 PM. Govt-licensed travel & recruitment agency.",
  alternates: { canonical: "/contactus" },
};

export default function ContactUs() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contact Us", href: "/contactus" },
        ])) }}
      />
      <ContactUsPage />
    </>
  );
}

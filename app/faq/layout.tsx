import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "FAQ | Best Overseas Recruitment & Visa Agency in Punjab" },
  description:
    "Answers on overseas jobs, work visas, E-Migrate, GAMCA medical and fees from Punjab's govt-licensed manpower consultancy (RA B-1794), working since 2002.",
  alternates: { canonical: "/faq" },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

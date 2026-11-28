import { ChevronDown } from "lucide-react";
import styles from "./homedemo.module.css";
import { LICENCE_SHORT, LICENCE_VALID_TO, WORKERS_PLACED, waLink } from "./contact";

// One source for the visible answers AND the FAQPage JSON-LD, so they always match.
export const faqs = [
  {
    q: "Are you a government-licensed agency?",
    a: `Yes. We hold Recruiting Agent licence ${LICENCE_SHORT} from the Ministry of External Affairs, Government of India, valid to ${LICENCE_VALID_TO}, and we are members of ALMRA Punjab. You can check any agent's licence yourself on emigrate.gov.in.`,
  },
  {
    q: "Which countries do you send workers to?",
    a: "The UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain in the Gulf; Poland, Romania, Croatia and other European countries; and the USA on the H-2B visa.",
  },
  {
    q: "How long have you been in business?",
    a: `Since 2002. More than ${WORKERS_PLACED} workers have gone abroad through our Nakodar office.`,
  },
  {
    q: "I don't see a job for my trade. What should I do?",
    a: "Send us your trade and experience on WhatsApp. We'll tell you if anything fits now, and contact you if a matching job comes in later.",
  },
  {
    q: "What are your charges?",
    a: "Our charges are minimal and transparent, with no hidden fees. We tell you every charge before you start, and your first advice is free.",
  },
  {
    q: "Can I visit your office?",
    a: "Yes. Walk in to our office on Jalandhar Road, Nakodar, Monday to Saturday, 9:00 AM to 6:30 PM. No appointment needed.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export default function Faq() {
  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <div className={`${styles.container} ${styles.faqInner}`}>
        <div>
          <h2 id="faq-title" className={styles.h2}>
            Questions families ask us
          </h2>
          <p className={styles.lead}>
            Still unsure?{" "}
            <a className={styles.redLink} href={waLink("Hi, I have a question about working abroad.")} target="_blank" rel="noopener noreferrer">
              Ask us on WhatsApp
            </a>{" "}
            &mdash; a real person replies.
          </p>
        </div>
        <div className={styles.faqList}>
          {faqs.map((f) => (
            <details key={f.q} className={styles.faqItem}>
              <summary>
                {f.q}
                <ChevronDown size={20} aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

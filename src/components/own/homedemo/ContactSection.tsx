import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import UnifiedContactForm from "@/components/own/UnifiedContactForm";
import styles from "./homedemo.module.css";
import { ADDRESS_FULL, EMAIL, HOURS, MAPS_URL, PHONE_CALL, PHONE_CALL_TEL, SERVED_TOWNS } from "./contact";

/**
 * Call-back form + office details (this replaced the separate "Visit our
 * office" section). The form itself is the site's shared UnifiedContactForm
 * (same validation, /api submission and CRM hand-off) — only the frame
 * around it is demo-styled.
 */
export default function ContactSection() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.container}>
        <div className={styles.contactCard}>
          <div className={styles.contactIntro}>
            <h2 id="contact-title" className={styles.h2}>
              Prefer a phone call?
            </h2>
            <p className={styles.lead}>
              Leave your number and our Nakodar team will call you back, Monday to Saturday. We&rsquo;ll look
              at your trade and experience and tell you which countries fit you.
            </p>
            <ul className={styles.contactList}>
              <li>
                <Phone size={19} aria-hidden="true" />
                <a href={`tel:${PHONE_CALL_TEL}`}>{PHONE_CALL}</a>
              </li>
              <li>
                <Mail size={19} aria-hidden="true" />
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <MapPin size={19} aria-hidden="true" />
                <span>{ADDRESS_FULL}</span>
              </li>
              <li>
                <Clock size={19} aria-hidden="true" />
                <span>{HOURS} &middot; walk in, no appointment needed</span>
              </li>
            </ul>
            <a className={styles.directionsBtn} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              <Navigation size={18} aria-hidden="true" />
              Get directions
            </a>
            <p className={styles.contactTowns}>
              We also serve{" "}
              {SERVED_TOWNS.map((t, i) => (
                <span key={t.href}>
                  <Link href={t.href}>{t.label}</Link>
                  {i < SERVED_TOWNS.length - 2 ? ", " : i === SERVED_TOWNS.length - 2 ? " and " : ""}
                </span>
              ))}{" "}
              &mdash; <Link href="/punjab">all of Punjab</Link>.
            </p>
          </div>
          <div className={styles.formPanel}>
            {/* source tag shows up on the lead; switch to "homepage-footer" when this replaces the homepage */}
            <UnifiedContactForm
              source="homepage-demo"
              submitLabel="Request a call back"
              posthogContext={{ source: "homepage_demo" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Building2, HandCoins, HeartHandshake, ShieldCheck } from "lucide-react";
import styles from "./homedemo.module.css";
import { FOUNDED_YEAR, LICENCE_SHORT, LICENCE_VALID_TO, VERIFY_GUIDE_URL } from "./contact";

// Real photos of the Nakodar office (no stock images here).
const tiles = [
  {
    src: "/shiva-manpower-support-team.webp",
    alt: "Shiva Travel & Manpower Consultants shopfront on Jalandhar Road, Nakodar, with the licence board",
    caption: "Our office on Jalandhar Road, Nakodar",
    sizes: "(max-width: 1023px) 100vw, 540px",
  },
  {
    src: "/carousel 3.webp",
    alt: "Reception of the Nakodar office",
    caption: "Reception",
    sizes: "(max-width: 1023px) 50vw, 270px",
  },
  {
    src: "/carousel 4.webp",
    alt: "Consultation cabin in the Nakodar office",
    caption: "Where we sit down with you",
    sizes: "(max-width: 1023px) 50vw, 270px",
  },
];

/** Office photo mosaic + founder quote on one side, four reasons on the other. */
export default function WhyUs({ years }: { years: number }) {
  const reasons = [
    {
      Icon: ShieldCheck,
      title: "Government licensed",
      body: (
        <>
          MEA licence {LICENCE_SHORT}, valid to {LICENCE_VALID_TO}.{" "}
          <Link href={VERIFY_GUIDE_URL}>See how to check it</Link>.
        </>
      ),
    },
    {
      Icon: Building2,
      title: `In Nakodar since ${FOUNDED_YEAR}`,
      body: <>Walk in Monday to Saturday, 9 AM&ndash;6:30 PM, and meet the team.</>,
    },
    {
      Icon: HandCoins,
      title: "Minimal, clear charges",
      body: <>We tell you every charge before you start. No hidden fees.</>,
    },
    {
      Icon: HeartHandshake,
      title: "With you before and after you fly",
      body: <>Medical, E-Migrate and a briefing before you leave &mdash; and support after you land.</>,
    },
  ];

  return (
    <section className={styles.why} aria-labelledby="why-title">
      <div className={`${styles.container} ${styles.whyGrid}`}>
        <div className={styles.whyMedia}>
          <div className={styles.mosaic}>
            {tiles.map((t) => (
              <figure key={t.src} className={styles.mosaicTile}>
                <Image src={t.src} alt={t.alt} fill sizes={t.sizes} />
                <figcaption>{t.caption}</figcaption>
              </figure>
            ))}
          </div>
          <figure className={styles.quoteCard}>
            <blockquote>
              &ldquo;I started Shiva with one rule &mdash; no fake promises. {years} years later, that&rsquo;s
              still the only rule.&rdquo;
            </blockquote>
            <figcaption>
              <Image src="/founder.webp" alt="" width={44} height={44} sizes="44px" />
              <span>
                <strong>Mr. Tarsem Lal</strong>
                Founder
              </span>
            </figcaption>
          </figure>
        </div>

        <div>
          <h2 id="why-title" className={styles.h2}>
            Why families in Punjab choose us
          </h2>
          <p className={styles.lead}>
            For {years} years, families across Doaba have trusted us with their children&rsquo;s first job
            abroad.
          </p>
          <ul className={styles.reasons}>
            {reasons.map(({ Icon, title, body }) => (
              <li key={title} className={styles.reason}>
                <span className={styles.reasonIcon}>
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./homedemo.module.css";
import { waLink } from "./contact";

// Same destinations and photos as CareerDestinations.tsx on the live homepage.
const countries = [
  { name: "UAE (Dubai)", sub: "Construction & hospitality", image: "/UAE.jpg", href: "/jobs/uae" },
  { name: "Saudi Arabia", sub: "Engineering & trades", image: "/saudi-arabia-jobs-shiva-manpower.webp", href: "/jobs/saudi-arabia" },
  { name: "Qatar", sub: "Oil & gas, services", image: "/Rectangle 4.webp", href: "/jobs/qatar" },
  { name: "USA", sub: "Seasonal work · H-2B visa", image: "/usa-h2b-jobs-indian-workers.webp", href: "/jobs/usa" },
  { name: "Poland", sub: "Manufacturing", image: "/poland-jobs-shiva-manpower.webp", href: "/jobs/poland" },
  { name: "Romania", sub: "Warehouse & logistics", image: "/romania-jobs-shiva-manpower.webp", href: "/jobs/romania" },
  { name: "Croatia", sub: "Construction & industry", image: "/Rectangle 3.webp", href: "/visa/croatia" },
  { name: "Rest of Europe", sub: "Skilled & semi-skilled", image: "/Rectangle 2.webp", href: "/jobs/europe" },
];

const TRADE_MESSAGE = "Hi, I'm looking for a job abroad. My trade is: ";

/** The homepage's way into jobs: pick a country (the hero's "Find jobs" button lands here). */
export default function Countries() {
  return (
    <section id="jobs" className={styles.countries} aria-labelledby="countries-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="countries-title" className={styles.h2}>
            Where do you want to work?
          </h2>
          <p className={styles.lead}>
            Gulf jobs, Europe work permits and USA H-2B visas. Pick a country to see jobs, salaries and visa
            steps.
          </p>
        </div>

        <div className={styles.countryGrid}>
          {countries.map((c) => (
            <Link key={c.name} href={c.href} className={styles.countryCard}>
              <div className={styles.countryImg}>
                <Image src={c.image} alt="" fill sizes="(max-width: 1023px) 50vw, 300px" />
              </div>
              <div className={styles.countryInfo}>
                <span>
                  <span className={styles.countryName}>{c.name}</span>
                  <span className={styles.countrySub}>{c.sub}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" className={styles.countryArrow} />
              </div>
            </Link>
          ))}
        </div>

        <p className={styles.afterGrid}>
          Also <Link href="/visa/kuwait">Kuwait</Link>, Oman and <Link href="/visa/bahrain">Bahrain</Link>.{" "}
          <Link href="/current-demands">See all current job openings</Link>. Don&rsquo;t see your trade?{" "}
          <a className={styles.redLink} href={waLink(TRADE_MESSAGE)} target="_blank" rel="noopener noreferrer">
            Tell us on WhatsApp <ArrowRight size={15} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}

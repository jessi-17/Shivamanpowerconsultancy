"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Facebook, Instagram, Youtube, type LucideIcon } from "lucide-react";
import {
  destinations,
  immigrationServices,
  quickLinks,
  serviceAreas,
  socials,
  visaServices,
  workPermits,
} from "../footerLinks";
import styles from "./footer.module.css";
import { LICENCE_FULL, LICENCE_VALID_TO } from "./contact";

// Bundled icons (the iconify ones load over the network and can show up empty).
const SOCIAL_ICONS: Record<string, LucideIcon> = { Facebook, Instagram, YouTube: Youtube };

const groups = [
  { title: "Quick links", links: quickLinks },
  { title: "Jobs abroad", links: destinations },
  { title: "Work permits", links: workPermits },
  { title: "Visa services", links: visaServices },
  { title: "Guidance", links: immigrationServices },
  { title: "Areas we serve", links: serviceAreas },
];

/**
 * Short footer for /homedemo. Address, phone and WhatsApp are in the
 * "Visit our office" section right above, so they aren't repeated here.
 * Every link from the full footer is still in the HTML (so search engines
 * keep finding them), folded under "All pages".
 */
export default function CompactFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/homedemo" className={styles.logo} aria-label="Shiva Travel & Manpower Consultants — Home">
              <Image src="/image.png" alt="" width={57} height={52} sizes="57px" />
            </Link>
            <div>
              <p className={styles.name}>Shiva Travel &amp; Manpower Consultants</p>
              <p className={styles.tag}>
                Recruiting Agent licence {LICENCE_FULL}, Ministry of External Affairs, Govt. of India, valid
                to {LICENCE_VALID_TO}.
              </p>
            </div>
          </div>

          <div className={styles.socials}>
            {socials
              .filter((s) => SOCIAL_ICONS[s.label])
              .map((s) => {
                const SocialIcon = SOCIAL_ICONS[s.label];
                return (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                    <SocialIcon size={18} aria-hidden="true" />
                  </a>
                );
              })}
          </div>
        </div>

        <details className={styles.more}>
          <summary>
            All pages: jobs, visas, guidance and areas
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <div className={styles.grid}>
            {groups.map((g) => (
              <nav key={g.title} aria-label={g.title}>
                <p className={styles.groupTitle}>{g.title}</p>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </details>

        <div className={styles.bottom}>
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} Shiva Travel &amp; Manpower Consultants. All rights reserved.
          </span>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

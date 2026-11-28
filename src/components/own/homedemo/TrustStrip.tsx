import { Globe2, MessageCircle, ShieldCheck, Users } from "lucide-react";
import styles from "./homedemo.module.css";
import { COUNTRIES_COUNT, FOUNDED_YEAR, LICENCE_SHORT, WORKERS_PLACED } from "./contact";

/** Four plain trust points under the banner (replaces the big-number card). */
export default function TrustStrip() {
  const points = [
    { Icon: ShieldCheck, title: "Govt. of India licensed", sub: `MEA licence ${LICENCE_SHORT}` },
    { Icon: Users, title: `${WORKERS_PLACED}+ workers placed`, sub: `Since ${FOUNDED_YEAR}, from Nakodar` },
    { Icon: Globe2, title: `${COUNTRIES_COUNT}+ countries`, sub: "Gulf, Europe and the USA" },
    { Icon: MessageCircle, title: "Free first advice", sub: "On WhatsApp or at our office" },
  ];

  return (
    <div className={styles.strip}>
      <ul className={`${styles.container} ${styles.stripList}`} aria-label="Why you can trust us">
        {points.map(({ Icon, title, sub }) => (
          <li key={title}>
            <span className={styles.stripIcon}>
              <Icon size={22} aria-hidden="true" />
            </span>
            <span>
              <strong>{title}</strong>
              <span>{sub}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

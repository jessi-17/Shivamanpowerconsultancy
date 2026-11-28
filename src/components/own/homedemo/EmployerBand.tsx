import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./homedemo.module.css";
import { FOUNDED_YEAR, LICENCE_SHORT } from "./contact";

/** The one visible path for overseas employers (B2B). */
export default function EmployerBand() {
  return (
    <section className={styles.employers} aria-labelledby="employers-title">
      <div className={`${styles.container} ${styles.employersInner}`}>
        <div>
          <h2 id="employers-title" className={styles.h2}>
            Hiring workers from India?
          </h2>
          <p className={styles.lead}>
            We recruit workers from Punjab for employers in the Gulf, Europe and the USA. In business since{" "}
            {FOUNDED_YEAR}. Govt. of India licence {LICENCE_SHORT}.
          </p>
        </div>
        <Link href="/employers" className={styles.outlineBtn}>
          Hire workers from Punjab <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

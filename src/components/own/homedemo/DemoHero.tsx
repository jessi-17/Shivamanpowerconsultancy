import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ShieldCheck } from "lucide-react";
import styles from "./homedemo.module.css";
import WhatsAppIcon from "./WhatsAppIcon";
import { LICENCE_SHORT, VERIFY_GUIDE_URL, WA_LABEL, waLink } from "./contact";

export default function DemoHero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Image
        src="/dubai-skyline-business-bay.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.heroBg}
      />
      <div className={styles.heroWash} />

      <div className={styles.container}>
        <div className={styles.heroText}>
          {/* The small first line carries the search keyword; the big line is the promise. */}
          <h1 id="hero-title" className={styles.h1}>
            <span className={styles.h1Kicker}>Govt.-licensed manpower consultancy in Punjab</span>
            <span className={styles.h1Main}>
              Real jobs abroad.
              <br />
              <em>No fake promises.</em>
            </span>
          </h1>
          <p className={styles.sub}>
            Since 2002, we have sent workers from Punjab to jobs in the Gulf, Europe and the USA. Send
            us your trade on WhatsApp &mdash; our Nakodar team will tell you, free, which jobs fit you.
          </p>
          <p className={styles.punjabi} lang="pa">
            ਵਿਦੇਸ਼ ਵਿੱਚ ਨੌਕਰੀ ਲਈ ਸਾਨੂੰ WhatsApp ਕਰੋ &mdash; ਪੰਜਾਬੀ ਜਾਂ ਹਿੰਦੀ ਵਿੱਚ ਗੱਲ ਕਰੋ। ਪਹਿਲੀ ਸਲਾਹ ਮੁਫ਼ਤ ਹੈ।
          </p>
          <div className={styles.ctaRow}>
            <a className={styles.waBtn} href={waLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={22} />
              {WA_LABEL}
            </a>
            <a className={styles.outlineBtn} href="#jobs">
              Jobs by country <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <p className={styles.fraudNote}>
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              Before you pay any agent, check their government licence. Ours is {LICENCE_SHORT} &mdash;{" "}
              <Link href={VERIFY_GUIDE_URL}>see how to check</Link>.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

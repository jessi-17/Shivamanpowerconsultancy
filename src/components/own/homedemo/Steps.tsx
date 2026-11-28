import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Plane, Stamp, UserCheck } from "lucide-react";
import styles from "./homedemo.module.css";
import WhatsAppIcon from "./WhatsAppIcon";
import { WA_LABEL, waLink } from "./contact";

const steps = [
  { Icon: MessageCircle, title: "Talk to us", body: <>Tell us your trade on WhatsApp or at the office. First advice is free.</> },
  { Icon: UserCheck, title: "Interview", body: <>Meet the overseas employer, in person or online. We prepare you first.</> },
  {
    Icon: Stamp,
    title: "Visa & papers",
    body: (
      <>
        We guide you through the work permit, medical and{" "}
        <Link href="/services/e-migrate">E-Migrate</Link>.
      </>
    ),
  },
  { Icon: Plane, title: "Fly & settle", body: <>A briefing before you leave, and support after you land.</> },
];

/** The 4-step process on a navy band. */
export default function Steps() {
  return (
    <section className={styles.stepsBand} aria-labelledby="steps-title">
      {/* Worker photo fading into the navy gradient (decorative) */}
      <div className={styles.stepsPhoto} aria-hidden="true">
        <Image src="/Rectangle 1.webp" alt="" fill sizes="(max-width: 767px) 100vw, 55vw" />
      </div>
      <div className={styles.container}>
        <div className={styles.stepsHead}>
          <h2 id="steps-title" className={styles.h2}>
            From Nakodar to your job abroad in 4 steps
          </h2>
        </div>
        <ol className={styles.steps}>
          {steps.map(({ Icon, title, body }, i) => (
            <li key={title} className={styles.step}>
              <span className={styles.stepIcon}>
                <Icon size={24} aria-hidden="true" />
              </span>
              <span className={styles.stepNum}>Step {i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <div className={styles.stepsCta}>
          <a className={styles.waBtn} href={waLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={22} />
            {WA_LABEL}
          </a>
        </div>
      </div>
    </section>
  );
}

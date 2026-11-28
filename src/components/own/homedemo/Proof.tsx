import type { VisaStamp } from "../../../../app/api/admin/credibility/store";
import styles from "./homedemo.module.css";
import Carousel from "./Carousel";

/** Real visa photos from the admin "credibility" data. */
export default function Proof({ stamps }: { stamps: VisaStamp[] }) {
  if (stamps.length === 0) return null;

  return (
    <section className={styles.proof} aria-labelledby="proof-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="proof-title" className={styles.h2}>
            Work visas our candidates received
          </h2>
          <p className={styles.lead}>Recent work-permit and visa approvals for candidates from our office.</p>
        </div>

        {/* Photos only: the name/country captions in the admin data don't match
            the posters, and each poster already shows the candidate's name and country. */}
        <Carousel label="Visa approvals" slideClassName={styles.visaSlide} autoplayMs={3500}>
          {stamps.map((s, i) => (
            <div key={`${s.img}-${i}`} className={styles.visaCard}>
              <img src={s.img} alt="Visa approval received by a Shiva Travel candidate" loading="lazy" />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

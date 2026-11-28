import { Instagram, Youtube } from "lucide-react";
import styles from "./homedemo.module.css";
import Carousel from "./Carousel";
import { INSTAGRAM_URL, YOUTUBE_URL } from "./contact";

// Same reels as the "Real Workers. Real Videos." section (ClientVideos.tsx) on the live homepage.
const reels: { id: string; label: string; place: string; type: "reel" | "p" }[] = [
  { id: "DYAOpKwmmdm", label: "Success Story", place: "Overseas", type: "p" },
  { id: "DX_esaDCt4u", label: "Recent Interview", place: "Nakodar Office", type: "reel" },
  { id: "DX68mgIyUGh", label: "Live Update", place: "Overseas", type: "reel" },
  { id: "DWEVQ5PjuBd", label: "Interviews", place: "Nakodar Office", type: "reel" },
  { id: "DFUZ2gJNj2d", label: "Bulgaria Placement", place: "Europe", type: "reel" },
  { id: "DWNzMiVFbzb", label: "Factory Worker", place: "Dubai", type: "reel" },
  { id: "DUffhPTkf0C", label: "KFC Dubai Visa", place: "UAE", type: "reel" },
  { id: "DUDr71Bksev", label: "Work Permit Approved", place: "Bulgaria", type: "reel" },
  { id: "DSqwW-NEcHC", label: "Client Success", place: "Gulf Region", type: "reel" },
];

/** Instagram reels from real candidates, in the shared carousel. Each card opens the reel on Instagram. */
export default function RealVideos() {
  return (
    <section className={styles.videos} aria-labelledby="videos-title">
      <div className={styles.container}>
        <div className={`${styles.sectionHead} ${styles.sectionHeadRow}`}>
          <div>
            <h2 id="videos-title" className={styles.h2}>
              Real workers. Real videos.
            </h2>
            <p className={styles.lead}>Not actors &mdash; our candidates, filmed at our office and after they landed.</p>
          </div>
          <div className={styles.videoLinks}>
            <a className={styles.outlineBtn} href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <Instagram size={18} aria-hidden="true" /> Instagram
            </a>
            <a className={styles.outlineBtn} href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
              <Youtube size={18} aria-hidden="true" /> YouTube
            </a>
          </div>
        </div>

        <Carousel label="Candidate videos" slideClassName={styles.videoSlide}>
          {reels.map((r) => (
            <a
              key={r.id}
              href={`https://www.instagram.com/${r.type}/${r.id}/`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.videoCard}
              draggable={false}
            >
              {/* Instagram embed, cropped to show only the video; clicks go to the link */}
              <iframe
                src={`https://www.instagram.com/${r.type}/${r.id}/embed/`}
                title={`${r.label} — Instagram video`}
                loading="lazy"
                scrolling="no"
                allow="encrypted-media"
                tabIndex={-1}
              />
              <span className={styles.videoShade} aria-hidden="true" />
              <span className={styles.videoLabel}>
                <strong>{r.label}</strong>
                {r.place}
              </span>
            </a>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

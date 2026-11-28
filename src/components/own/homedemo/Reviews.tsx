import { ArrowRight, Star } from "lucide-react";
import styles from "./homedemo.module.css";
import Carousel from "./Carousel";
import GoogleG from "./GoogleG";
import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, RATING, REVIEW_COUNT } from "./contact";

// Word for word from the first row of Testimonials.tsx (the Google reviews
// already shown on the live homepage). Keep these identical to Google.
const reviews = [
  {
    name: "Ruksarmani Dadrha",
    text: "Shiva Travel is the most trusted consultant for Gulf and Europe work permits. They helped me and my cousin both. One went to Dubai, the other to Poland. Very professional.",
  },
  {
    name: "Vicky Jain",
    text: "Best travel agent in Punjab. I received my work permit for Romania through them. Smooth process and very supportive team throughout.",
  },
  {
    name: "Nishan Begraj",
    text: "Shiva Travel services is amazing! Their process is hassle free, making everything easy. They give great recommendations. The offers are good and reasonably priced too!",
  },
  {
    name: "Ajit Singh Rawat",
    text: "The service is great as long as you clearly cross your point. Owner is so friendly and patient. Very helpful staff and from here the work of sending people abroad gets done quickly.",
  },
  {
    name: "Amandeep",
    text: "Shiva Travel and Manpower Consultants is an excellent and highly reliable service provider. Their professionalism, transparency, and commitment to customer satisfaction truly set them apart.",
  },
  {
    name: "Naveen Kumar",
    text: "I had a great experience with Shiva Travel & Manpower Consultants. The team is very professional, knowledgeable, and supportive throughout the entire process.",
  },
];

function Stars() {
  return (
    <span className={styles.stars} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section className={styles.reviews} aria-labelledby="reviews-title">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <h2 id="reviews-title" className={styles.h2}>
            What workers and families say
          </h2>
          <p className={`${styles.lead} ${styles.ratingLine}`}>
            <GoogleG size={18} />
            <strong>{RATING}</strong>
            <Stars />
            <span>from {REVIEW_COUNT} Google reviews</span>
          </p>
        </div>

        <Carousel label="Google reviews" slideClassName={styles.reviewSlide} autoplayMs={6000}>
          {reviews.map((r) => (
            <figure key={r.name} className={styles.reviewCard}>
              <Stars />
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>Google review</span>
              </figcaption>
            </figure>
          ))}
        </Carousel>

        <div className={styles.reviewAsk}>
          <a className={styles.outlineBtn} href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
            Read all {REVIEW_COUNT} reviews on Google
          </a>
          <p>
            Got your visa through us? A short Google review helps other families find a licensed agent.{" "}
            <a className={styles.redLink} href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer">
              Write a review <ArrowRight size={15} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

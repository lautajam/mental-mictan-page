import type { Review } from "@/types";
import styles from "./ReviewCard.module.css";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const stars = "★".repeat(review.rating);

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.avatar} aria-hidden="true">
          {review.initial}
        </div>
        <div>
          <p className={styles.author}>{review.author}</p>
          <p className={styles.date}>{review.date}</p>
        </div>
      </div>

      <div
        className={styles.stars}
        aria-label={`${review.rating} de 5 estrellas`}
      >
        {stars}
      </div>

      <p className={styles.text}>{review.text}</p>

      <div className={styles.source}>
        <span>Opinión de demostración</span>
        <span className={styles.googleG} aria-hidden="true">
          G
        </span>
      </div>
    </article>
  );
}

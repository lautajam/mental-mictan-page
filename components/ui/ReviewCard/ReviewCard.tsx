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
        <div className={styles.avatar}>
          {review.photo ? (
            <img
              src={review.photo}
              alt={review.author}
              className={styles.avatarImg}
              loading="lazy"
            />
          ) : (
            <span aria-hidden="true">{review.author.charAt(0)}</span>
          )}
        </div>
        <p className={styles.author}>{review.author}</p>
      </div>

      <div
        className={styles.stars}
        aria-label={`${review.rating} de 5 estrellas`}
      >
        {stars}
      </div>

      <p className={styles.text}>{review.text}</p>
    </article>
  );
}

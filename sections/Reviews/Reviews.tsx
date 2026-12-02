import { reviews, reviewsSummary } from "@/data/reviews";
import { siteConfig } from "@/data/config";
import { ReviewCard } from "@/components/ui/ReviewCard/ReviewCard";
import { ButtonLink } from "@/components/ui/Button/Button";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Reviews.module.css";

export function Reviews() {
  return (
    <section className={styles.section} id="opiniones">
      <div className="container">
        <RevealWrapper>
          <div style={{ textAlign: "center" }}>
            <span className="eyebrow">Opiniones</span>
            <h2 className={styles.heading}>Experiencias de clientes</h2>
            <p className={styles.description}>
              La satisfacción de quienes vivieron la experiencia es una parte
              fundamental de mi trabajo.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <div className={styles.summary}>
            <div
              className={styles.score}
              aria-label={`Puntuación: ${reviewsSummary.score}`}
            >
              {reviewsSummary.score.toFixed(1)}
            </div>
            <div className={styles.summaryDetails}>
              <div
                className={styles.stars}
                aria-label="5 de 5 estrellas"
              >
                ★★★★★
              </div>
              <p className={styles.reviewsCount}>
                Basado en {reviewsSummary.total} opiniones
              </p>
              <div className={styles.googleMark}>
                <span className={styles.googleG} aria-hidden="true">G</span>
                <span>Reseñas de Google</span>
              </div>
            </div>
          </div>
        </RevealWrapper>

        <div className={styles.grid}>
          {reviews.map((review, i) => (
            <RevealWrapper key={review.id} delay={200 + i * 100}>
              <ReviewCard review={review} />
            </RevealWrapper>
          ))}
        </div>

        <div className={styles.bottom}>
          <ButtonLink
            href={siteConfig.googleReviewsUrl}
            variant="primary"
            size="lg"
          >
            VER TODAS LAS OPINIONES EN GOOGLE
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

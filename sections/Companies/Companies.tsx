import { companies } from "@/data/companies";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Companies.module.css";

const COPIES = 4;

export function Companies() {
  return (
    <section className={styles.section} id="empresas">
      <RevealWrapper>
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow">Experiencia y confianza</span>
          <h2 className={styles.heading}>Empresas que confiaron en mí</h2>
        </div>
      </RevealWrapper>

      <div
        className={styles.marquee}
        aria-label="Logos de empresas que confiaron en Mictan"
      >
        <div className={styles.track}>
          {/* 4 copies so the track stays filled on wide screens; CSS shifts by 25% for a seamless loop */}
          {Array.from({ length: COPIES }).map((_, copy) =>
            companies.map((company) => (
              <div
                key={`${copy}-${company.id}`}
                className={styles.logo}
                aria-hidden={copy > 0 ? "true" : undefined}
              >
                <img src={company.logo} alt={copy === 0 ? company.name : ""} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

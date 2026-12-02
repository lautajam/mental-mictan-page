import { companies } from "@/data/companies";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Companies.module.css";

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
          {/* Original set */}
          {companies.map((company) => (
            <div key={company.id} className={styles.logo}>
              <img src={company.logo} alt={company.name} />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {companies.map((company) => (
            <div key={`dup-${company.id}`} className={styles.logo} aria-hidden="true">
              <img src={company.logo} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

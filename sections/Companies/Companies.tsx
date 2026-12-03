import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import { LogoMarquee } from "./LogoMarquee";
import styles from "./Companies.module.css";

export function Companies() {
  return (
    <section className={styles.section} id="empresas">
      <RevealWrapper>
        <div className="container" style={{ textAlign: "center" }}>
          <span className="eyebrow">Experiencia y confianza</span>
          <h2 className={styles.heading}>
            Empresas que{" "}
            <br className="break-narrow" />
            confiaron en mí
          </h2>
        </div>
      </RevealWrapper>

      <LogoMarquee />
    </section>
  );
}

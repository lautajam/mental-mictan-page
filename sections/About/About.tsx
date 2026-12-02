import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./About.module.css";

// Mock portrait — replace with "/foto.jpg" when real image is available
const PORTRAIT_SRC = "https://picsum.photos/seed/mictan-portrait/490/612";

const awards = [
  {
    title: "Campeón nacional de Mentalismo",
    detail: "Talento Mágico 2025, Buenos Aires",
  },
  {
    title: "Creador de material mágico",
    detail: "Libros, efectos y productos para magos.",
  },
  {
    title: "Docente de magia y mentalismo",
    detail: "Biblioteca Popular Alberdi, Buenos Aires",
  },
];

export function About() {
  return (
    <section className={styles.section} id="sobre-mi">
      <div className="container">
        <div className={styles.grid}>
          <RevealWrapper>
          <div className={styles.portraitWrap}>
            <img
              className={styles.portrait}
              src={PORTRAIT_SRC}
              alt="Mictan realizando su show de mentalismo"
            />
          </div>
          </RevealWrapper>

          <RevealWrapper delay={150}>
          <div className={styles.content}>
            <span className="eyebrow">Sobre mí</span>

            <h2 className={styles.title}>Mictan</h2>

            <span className={styles.role}>Mago &amp; mentalista</span>

            <p className={styles.leadCopy}>
              Lautaro J. A. Merino, conocido artísticamente como Mictan, cuenta
              con más de 10 años de trayectoria en el mundo de la magia y más de
              9 años de especialización en mentalismo.
            </p>

            <p className={styles.bodyCopy}>
              Su propuesta artística combina misterio, ilusionismo y humor en
              espectáculos participativos, donde la interacción con el público y
              una cuidada puesta en escena dan vida a experiencias que desafían
              la lógica y despiertan el asombro.
            </p>

            <p className={styles.bodyCopy}>
              A lo largo de su carrera se ha presentado en teatros, salas y
              espacios culturales como El Bar Mágico, Espacio García, Dei
              Quaranta, Puerta Medrano y El Vitral, además de participar en
              numerosos eventos privados.
            </p>

            <p className={styles.bodyCopy}>
              Su estilo se caracteriza por un mentalismo contemporáneo, directo
              y dinámico, que combina técnica, presencia escénica y sensibilidad
              artística. Cada presentación se adapta al espacio y al público,
              buscando crear un clima de misterio, sorpresa y entretenimiento de
              principio a fin.
            </p>

            <div className={styles.awards} id="trayectoria">
              {awards.map((award) => (
                <div key={award.title} className={styles.award}>
                  <strong>{award.title}</strong>
                  <span>{award.detail}</span>
                </div>
              ))}
            </div>
          </div>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}

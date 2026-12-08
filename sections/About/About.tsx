import Image from "next/image";
import { findPhoto } from "@/lib/photos";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./About.module.css";

const awards = [
  {
    title: "Campeón Nacional de Mentalismo",
    detail: "Talento Mágico 2025, Buenos Aires.",
  },
  {
    title: "Creador de material mágico",
    detail: "Libros, efectos y productos para magos.",
  },
  {
    title: "Docente de magia y mentalismo",
    detail: "Biblioteca Popular Alberdi, Buenos Aires.",
  },
];

export function About() {
  // Busca public/fotos/retrato.* (jpg, jpeg, png, webp...)
  const PORTRAIT_SRC = findPhoto("retrato");

  return (
    <section className={styles.section} id="sobre-mi">
      <div className="container">
        <div className={styles.grid}>
          <RevealWrapper>
          <div className={styles.portraitWrap}>
            <Image
              className={styles.portrait}
              src={PORTRAIT_SRC}
              alt="Mictan realizando su show de mentalismo"
              width={490}
              height={612}
              sizes="(max-width: 575px) 90vw, (max-width: 991px) 420px, 490px"
            />
          </div>
          </RevealWrapper>

          <RevealWrapper delay={150}>
          <div className={styles.content}>
            <span className="eyebrow">Sobre mí</span>

            <h2 className={styles.title}>Mictan</h2>

            <span className={styles.role}>Mago &amp; mentalista</span>

            <p className={styles.leadCopy}>
              Me llamo Lautaro J. A. Merino, pero todos me dicen Mictan. Soy
              mago, más precisamente mentalista, y llevo más de 10 años
              sorprendiendo gente, 9 de ellos leyendo mentes.
            </p>

            <p className={styles.bodyCopy}>
              Mis shows se hacen con el público. Voy a leer lo que pensás,
              anticipar lo que elegís y hacerte reír en el medio.
            </p>

            <p className={styles.bodyCopy}>
              Llevé mis shows a teatros y salas de Buenos Aires como El Bar
              Mágico, Dei Quaranta y El Vitral, entre otras, y a eventos
              privados de todo tipo.
            </p>

            <p className={styles.bodyCopy}>
              Mi estilo es un mentalismo contemporáneo, directo y dinámico.
              Adapto cada presentación al espacio y al público para crear un
              clima de misterio y sorpresa de principio a fin.
            </p>

            <div className={styles.awards} id="trayectoria" data-nosnippet>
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

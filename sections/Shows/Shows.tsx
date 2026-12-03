"use client";

import { shows } from "@/data/shows";
import { siteConfig } from "@/data/config";
import { openWhatsApp } from "@/lib/whatsapp";
import { ShowCard } from "@/components/ui/ShowCard/ShowCard";
import { Button } from "@/components/ui/Button/Button";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Shows.module.css";

export function Shows() {
  return (
    <section className={styles.section} id="shows">
      <div className="container">
        <RevealWrapper>
        <div style={{ textAlign: "center" }}>
          <span className="eyebrow">Shows</span>
          <h2 className={styles.heading}>¿Qué show necesita tu evento?</h2>
          <p className={styles.description}>
            Cada evento es diferente. Por eso, ofrezco distintas propuestas de
            magia y mentalismo que se adaptan al espacio, al público y al tipo
            de experiencia que quieras crear.
          </p>
        </div>
        </RevealWrapper>

        <div className={styles.grid}>
          {shows.map((show, i) => (
            <RevealWrapper key={show.id} delay={i * 100}>
              <ShowCard show={show} />
            </RevealWrapper>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.bottomText}>
            ¿No sabés cuál es la propuesta indicada para tu evento?
            <br />
            Hablemos y encontremos la mejor opción para vos.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => openWhatsApp(siteConfig.showsWhatsAppMessage)}
          >
            HABLEMOS DE TU EVENTO
          </Button>
        </div>
      </div>
    </section>
  );
}

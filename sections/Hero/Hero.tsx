"use client";

import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import { Button } from "@/components/ui/Button/Button";
import styles from "./Hero.module.css";

export function Hero({ background }: { background: string }) {
  const bgStyle = {
    backgroundImage: `linear-gradient(rgba(8, 6, 6, 0.65), rgba(8, 6, 6, 0.80)), url("${background}")`,
  };

  return (
    <section className={styles.section} id="inicio" style={bgStyle}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Magia · Mentalismo</p>

        <h1 className={styles.title}>
          Mictan
          {/* Not visible: tells search engines and screen readers what Mictan does */}
          <span className="sr-only">, mago y mentalista para eventos</span>
        </h1>

        <p className={styles.subtitle}>Entretenimiento para tu evento</p>

        <p className={styles.description}>
          Experiencias que desafían la lógica, despiertan el asombro y
          convierten cada evento en algo inolvidable.
        </p>

        <div className={styles.cta}>
          <Button
            variant="primary"
            size="lg"
            pulse
            onClick={() => openWhatsApp(siteConfig.defaultWhatsAppMessage)}
          >
            CONSULTAR DISPONIBILIDAD
          </Button>
        </div>
      </div>

      <a href="#sobre-mi" className={styles.scroll}>
        Descubrir más sobre mí ↓
      </a>
    </section>
  );
}

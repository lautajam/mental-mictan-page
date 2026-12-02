"use client";

import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brand}>MICTAN</div>
            <p className={styles.description}>
              Mago y mentalista. Entretenimiento para eventos sociales, privados
              y corporativos.
            </p>
          </div>

          <div>
            <p className={styles.colTitle}>Contacto</p>
            <ul className={styles.links} role="list">
              <li>
                <a href="#contacto">Solicitar presupuesto</a>
              </li>
              <li>
                <button
                  onClick={() =>
                    openWhatsApp(siteConfig.defaultWhatsAppMessage)
                  }
                >
                  WhatsApp
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 <strong>MICTAN</strong> · Mago &amp; Mentalista. Todos los
            derechos reservados.
          </p>
          <a href="#inicio" className={styles.topLink}>
            VOLVER AL INICIO ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

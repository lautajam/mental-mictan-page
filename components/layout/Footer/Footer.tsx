"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button/Button";
import { ShowIcon } from "@/components/ui/ShowIcon/ShowIcon";
import { Modal } from "@/components/ui/Modal/Modal";
import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import { MindTrick } from "./MindTrick";
import { ZoneMap } from "./ZoneMap";
import styles from "./Footer.module.css";

const MAIL_PATH =
  "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m8 9L4 8v10h16V8l-8 5m0-2 8-5H4l8 5z";

const WHATSAPP_PATH =
  "M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.9 9.9 0 1 0 12.04 2m0 1.8a8.1 8.1 0 1 1-4.2 15.02l-.3-.18-3.08.9.92-3-.2-.31A8.1 8.1 0 0 1 12.04 3.8m-3.1 3.9c-.17 0-.45.06-.69.32-.23.26-.9.88-.9 2.14s.92 2.48 1.05 2.65c.13.17 1.8 2.88 4.44 3.92 2.2.87 2.65.7 3.12.65.48-.04 1.54-.63 1.76-1.24.22-.6.22-1.13.15-1.24-.06-.1-.23-.17-.49-.3-.26-.13-1.54-.76-1.78-.85-.24-.09-.4-.13-.58.13-.17.26-.67.85-.82 1.02-.15.18-.3.2-.56.07-.26-.13-1.1-.4-2.09-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.18.04-.33-.02-.46-.07-.13-.58-1.4-.8-1.92-.2-.5-.42-.43-.58-.44h-.5z";

const PIN_PATH =
  "M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7m0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5";

function Icon({ path, size = 18 }: { path: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

const socials = [
  {
    label: "Instagram",
    href: siteConfig.instagramUrl,
    path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  },
  {
    label: "Facebook",
    href: siteConfig.facebookUrl,
    path: "M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z",
  },
  {
    label: "YouTube",
    href: siteConfig.youtubeUrl,
    path: "M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z",
  },
];

export function Footer() {
  const [copied, setCopied] = useState(false);
  // Which popup is open (only reachable on narrow screens)
  const [popup, setPopup] = useState<"zone" | "trick" | null>(null);
  const closePopup = useCallback(() => setPopup(null), []);
  // The page is built with 2026; the browser then shows the current year
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026
  );

  const copiedTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function copyEmail() {
    navigator.clipboard?.writeText(siteConfig.email).then(() => {
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 4000);
    });
  }

  // Shown as a column on wide screens and inside a popup on narrow ones
  const zoneContent = (
    <>
      <ZoneMap />
      <p className={styles.zoneQuestion}>¿Tu evento no es acá?</p>
      <Button
        size="sm"
        className={styles.zoneButton}
        onClick={() => openWhatsApp(siteConfig.zoneWhatsAppMessage)}
      >
        CONSULTÁ TU ZONA
      </Button>
    </>
  );

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          {/* Izquierda: zona de trabajo */}
          <div className={styles.zone}>
            <p className={styles.colTitle}>Zonas donde trabajo</p>
            {zoneContent}
          </div>

          {/* Centro: marca y contacto */}
          <div className={styles.info}>
            <a href="#inicio" aria-label="Mictan — ir al inicio">
              <Image
                src="/logo.svg"
                alt="Mictan"
                width={261}
                height={220}
                className={styles.logo}
              />
            </a>
            <p className={styles.description}>
              Mago y mentalista.
              <br />
              Entretenimiento para eventos sociales, privados y corporativos.
            </p>
            <ul className={styles.social} role="list">
              <li>
                <button
                  type="button"
                  aria-label="WhatsApp"
                  onClick={() => openWhatsApp(siteConfig.defaultWhatsAppMessage)}
                >
                  <Icon path={WHATSAPP_PATH} />
                </button>
              </li>
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon path={social.path} />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  onClick={copyEmail}
                  aria-label={`Enviar un mail a ${siteConfig.email}`}
                  title={siteConfig.email}
                >
                  <Icon path={MAIL_PATH} />
                </a>
              </li>
            </ul>
          </div>

          {/* Pantallas angostas: botones que abren la zona y el truco */}
          <div className={styles.triggers}>
            <Button size="sm" onClick={() => setPopup("zone")}>
              ZONAS DONDE TRABAJO
            </Button>
            <Button size="sm" onClick={() => setPopup("trick")}>
              ¿TE LEO LA MENTE?
            </Button>
          </div>

          {/* Derecha: la sorpresa */}
          <div className={styles.surprise}>
            <p className={styles.colTitle}>¿Te leo la mente?</p>
            <MindTrick />
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} <strong>MICTAN</strong> · Mago &amp; Mentalista.
            <br />
            Todos los derechos reservados.
          </p>
        </div>
      </div>

      {/* mailto: does nothing without a mail app, so the address is also copied
          and this alert confirms it (same on desktop and phones) */}
      <div className={styles.toastArea} role="status" aria-live="polite">
        {copied && (
          <p className={styles.toast}>
            <span aria-hidden="true">✓</span> Mail copiado: {siteConfig.email}
          </p>
        )}
      </div>

      <Modal
        isOpen={popup === "zone"}
        onClose={closePopup}
        title="Zonas donde trabajo"
        titleIcon={<Icon path={PIN_PATH} size={30} />}
      >
        <div className={styles.popup}>{zoneContent}</div>
      </Modal>
      <Modal
        isOpen={popup === "trick"}
        onClose={closePopup}
        title="¿Te leo la mente?"
        titleIcon={<ShowIcon name="mentalism" className={styles.popupIcon} />}
      >
        <div className={styles.popup}>
          <MindTrick />
        </div>
      </Modal>
    </footer>
  );
}

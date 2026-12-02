"use client";

import { useState } from "react";
import Image from "next/image";
import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#shows", label: "Shows" },
  { href: "#galeria", label: "Galería" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function handleCta() {
    setIsOpen(false);
    openWhatsApp(siteConfig.defaultWhatsAppMessage);
  }

  function handleLinkClick() {
    setIsOpen(false);
  }

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Navegación principal">
        <div className={`container ${styles.inner}`}>
          <a href="#inicio" aria-label="Mictan — ir al inicio">
            <Image
              src="/logo.svg"
              alt="Mictan"
              width={180}
              height={48}
              className={styles.logo}
              priority
            />
          </a>

          <ul className={styles.nav} role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button className={styles.cta} onClick={handleCta}>
                CONTRATAR SHOW
              </button>
            </li>
          </ul>

          <button className={`${styles.cta} ${styles.barCta}`} onClick={handleCta}>
            CONTRATAR SHOW
          </button>

          <button
            className={styles.toggle}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        <div
          className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}
          id="mobile-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

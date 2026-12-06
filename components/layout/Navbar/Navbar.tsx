"use client";

import { useEffect, useRef, useState } from "react";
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
  // Section the visitor is currently looking at (highlighted in the menu)
  const [active, setActive] = useState("#inicio");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Highlight the link of the section being viewed
  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current = navLinks[0].href;

      if (atBottom) {
        current = navLinks[navLinks.length - 1].href;
      } else {
        // The last section whose top already went past this line wins
        const line = window.innerHeight * 0.35;
        for (const link of navLinks) {
          const section = document.querySelector(link.href);
          if (section && section.getBoundingClientRect().top <= line) {
            current = link.href;
          }
        }
      }

      setActive(current);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Tapping / clicking anywhere outside the open menu closes it (Esc too)
  useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(e: PointerEvent) {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      setIsOpen(false);
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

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
                <a
                  href={link.href}
                  className={`${styles.link} ${active === link.href ? styles.active : ""}`}
                  aria-current={active === link.href ? "location" : undefined}
                >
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
            ref={toggleRef}
            className={styles.toggle}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        <div
          ref={menuRef}
          className={`${styles.mobileMenu} ${isOpen ? styles.open : ""}`}
          id="mobile-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${styles.mobileLink} ${active === link.href ? styles.active : ""}`}
              aria-current={active === link.href ? "location" : undefined}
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

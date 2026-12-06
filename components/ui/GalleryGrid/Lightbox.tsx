"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { GalleryImage } from "@/types";
import styles from "./Lightbox.module.css";

// Minimum horizontal finger movement (px) that counts as a swipe
const SWIPE_MIN = 50;

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

/** Full screen photo viewer: just the photo, close button and prev/next. */
export function Lightbox({ images, index, onChange, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const image = images[index];
  const total = images.length;
  // Wraps around: after the last photo comes the first one
  const prev = () => onChange((index - 1 + total) % total);
  const next = () => onChange((index + 1) % total);

  // Lock page scroll and move focus in; give it back on close
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onChange((index - 1 + total) % total);
      else if (e.key === "ArrowRight") onChange((index + 1) % total);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [index, total, onChange, onClose]);

  if (!image) return null;

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      // Click on the dark background closes
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current =
          e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || total < 2) return;

        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy)) return;

        if (dx < 0) next();
        else prev();
      }}
    >
      {/* Plain <img> on purpose: the full-screen viewer shows the original photo
          right away (already loaded by the gallery), with no resizing delay or
          layout jump. Photos have different proportions, so it sizes itself. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={image.src} src={image.src} alt={image.alt} className={styles.photo} />

      <button
        ref={closeRef}
        type="button"
        className={`${styles.button} ${styles.close}`}
        onClick={onClose}
        aria-label="Cerrar"
      >
        ✕
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            className={`${styles.button} ${styles.prev}`}
            onClick={prev}
            aria-label="Foto anterior"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.next}`}
            onClick={next}
            aria-label="Foto siguiente"
          >
            ›
          </button>
        </>
      )}
    </div>,
    document.body
  );
}

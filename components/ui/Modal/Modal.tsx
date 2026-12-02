"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Modal.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  titleIcon?: React.ReactNode;
  large?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  headerMinimal?: boolean;
}

export function Modal({
  isOpen,
  onClose,
  title,
  titleIcon,
  large = false,
  children,
  footer,
  headerMinimal = false,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={[styles.dialog, large ? styles.dialogLarge : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {headerMinimal ? (
          <div className={styles.headerMinimal}>
            <button
              className={styles.close}
              onClick={onClose}
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className={styles.header}>
            <div className={styles.titleWrap}>
              {titleIcon && (
                <span className={styles.titleIcon}>{titleIcon}</span>
              )}
              {title && <h3 className={styles.title}>{title}</h3>}
            </div>
            <button
              className={styles.close}
              onClick={onClose}
              aria-label="Cerrar"
            >
              ✕
            </button>
          </div>
        )}

        <div className={styles.body}>{children}</div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

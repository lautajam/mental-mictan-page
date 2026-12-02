"use client";

import { useState } from "react";
import Image from "next/image";
import { Modal } from "@/components/ui/Modal/Modal";
import { Button } from "@/components/ui/Button/Button";
import { openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import type { Show } from "@/types";
import styles from "./ShowCard.module.css";

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleHire() {
    setIsOpen(false);
    openWhatsApp(
      `Hola, Mictan. Me interesa contratar el siguiente espectáculo: ${show.title}.\n\nQuisiera recibir más información sobre disponibilidad y presupuesto.`
    );
  }

  return (
    <>
      <article className={styles.card}>
        <img
          src={show.image}
          alt={show.imageAlt}
          className={styles.image}
          loading="lazy"
        />

        <div className={styles.body}>
          <span className={styles.number}>
            {show.number} / {show.label}
          </span>
          <h3 className={styles.title}>{show.title}</h3>
          <p className={styles.description}>{show.shortDescription}</p>

          <Button variant="outline" size="sm" full onClick={() => setIsOpen(true)}>
            MÁS INFORMACIÓN
          </Button>
        </div>
      </article>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={show.title}
        footer={
          <Button variant="primary" size="sm" onClick={handleHire}>
            CONTRATAR ESTE SHOW
          </Button>
        }
      >
        <img
          src={show.image}
          alt={show.imageAlt}
          className={styles.modalImage}
        />

        {show.longDescription.map((paragraph, i) => (
          <p key={i} className={styles.modalText}>
            {paragraph}
          </p>
        ))}

        <p className={styles.modalSubtitle}>Ideal para</p>
        <p className={styles.modalText} style={{ marginBottom: 0 }}>
          {show.idealFor}
        </p>
      </Modal>
    </>
  );
}

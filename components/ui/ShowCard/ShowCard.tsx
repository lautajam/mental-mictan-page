"use client";

import { useState } from "react";
import { ShowIcon } from "@/components/ui/ShowIcon/ShowIcon";
import { Modal } from "@/components/ui/Modal/Modal";
import { Button } from "@/components/ui/Button/Button";
import { fillMessage, openWhatsApp } from "@/lib/whatsapp";
import { siteConfig } from "@/data/config";
import type { Show } from "@/types";
import styles from "./ShowCard.module.css";

interface ShowCardProps {
  show: Show;
}

export function ShowCard({ show }: ShowCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Lets long titles with slashes ("Resto/Bar/Recepción") wrap after each "/"
  const displayTitle = show.title.replaceAll("/", "/​");

  function handleHire() {
    setIsOpen(false);
    openWhatsApp(
      fillMessage(siteConfig.showHireWhatsAppMessage, { show: show.title })
    );
  }

  return (
    <>
      <article className={styles.card}>
        <div className={styles.iconWrap}>
          <ShowIcon name={show.icon} className={styles.icon} />
        </div>

        <div className={styles.body}>
          <span className={styles.number}>
            {show.number} / {show.label}
          </span>
          <h3 className={styles.title}>{displayTitle}</h3>
          <p className={styles.description}>{show.shortDescription}</p>

          <Button
            variant="outline"
            size="sm"
            full
            className={styles.moreButton}
            onClick={() => setIsOpen(true)}
          >
            MÁS INFORMACIÓN
          </Button>
        </div>
      </article>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={displayTitle}
        titleIcon={<ShowIcon name={show.icon} className={styles.modalIcon} />}
        footer={
          <Button variant="primary" size="sm" onClick={handleHire}>
            CONSULTAR POR ESTE SHOW
          </Button>
        }
      >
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

"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal/Modal";
import type { GalleryImage } from "@/types";
import styles from "./GalleryGrid.module.css";

interface GalleryGridProps {
  images: GalleryImage[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className={styles.grid}>
        {images.map((image) => (
          <button
            key={image.id}
            type="button"
            className={styles.item}
            onClick={() => setSelected(image)}
            aria-label={`Ver foto: ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>

      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        large
        headerMinimal
      >
        {selected && (
          <img
            src={selected.src}
            alt={selected.alt}
            className={styles.lightboxImage}
          />
        )}
      </Modal>
    </>
  );
}

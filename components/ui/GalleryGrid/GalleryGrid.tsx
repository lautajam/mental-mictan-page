"use client";

import { useCallback, useState } from "react";
import { Lightbox } from "./Lightbox";
import type { GalleryImage } from "@/types";
import styles from "./GalleryGrid.module.css";

interface GalleryGridProps {
  images: GalleryImage[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className={styles.grid}>
        {images.map((image, i) => (
          <button
            key={image.id}
            type="button"
            className={styles.item}
            onClick={() => setSelected(i)}
            aria-label={`Ver foto: ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {selected !== null && (
        <Lightbox
          images={images}
          index={selected}
          onChange={setSelected}
          onClose={close}
        />
      )}
    </>
  );
}

"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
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
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 767px) 50vw, (max-width: 991px) 34vw, 26vw"
            />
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

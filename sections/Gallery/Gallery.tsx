import { getGalleryImages } from "@/lib/photos";
import { GalleryGrid } from "@/components/ui/GalleryGrid/GalleryGrid";
import { RevealWrapper } from "@/components/ui/RevealWrapper/RevealWrapper";
import styles from "./Gallery.module.css";

export function Gallery() {
  const galleryImages = getGalleryImages();

  return (
    <section className={styles.section} id="galeria">
      <div className="container">
        <RevealWrapper>
          <div style={{ textAlign: "center" }}>
            <span className="eyebrow">En escena</span>
            <h2 className={styles.heading}>Galería</h2>
            <p className={styles.description}>
              Algunos momentos de mis presentaciones, espectáculos y encuentros
              con el público.
            </p>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={150}>
          <GalleryGrid images={galleryImages} />
        </RevealWrapper>
      </div>
    </section>
  );
}

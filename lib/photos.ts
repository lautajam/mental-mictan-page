import fs from "node:fs";
import path from "node:path";
import type { GalleryImage } from "@/types";

const GALLERY_DIR = path.join(process.cwd(), "public", "fotos", "galeria");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;

/**
 * Lee todas las imágenes de public/fotos/galeria (orden alfabético).
 * Para agregar o quitar fotos de la galería alcanza con copiar o borrar
 * archivos en esa carpeta.
 */
export function getGalleryImages(): GalleryImage[] {
  if (!fs.existsSync(GALLERY_DIR)) return [];

  return fs
    .readdirSync(GALLERY_DIR)
    .filter((file) => IMAGE_EXT.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, i) => ({
      id: String(i + 1),
      src: `/fotos/galeria/${encodeURIComponent(file)}`,
      alt: `Foto ${i + 1} de la galería de Mictan`,
    }));
}

import fs from "node:fs";
import path from "node:path";
import type { GalleryImage } from "@/types";

const PHOTOS_DIR = path.join(process.cwd(), "public", "fotos");
const GALLERY_DIR = path.join(PHOTOS_DIR, "galeria");
const IMAGE_EXT = /\.(jpe?g|jfif|png|webp|avif|gif)$/i;

/**
 * Busca public/fotos/<nombre>.<cualquier extensión de imagen> y devuelve
 * su ruta pública. Así da igual si la foto es .jpg, .jpeg, .png, etc.
 * Si no la encuentra, devuelve la ruta con .jpg.
 */
export function findPhoto(baseName: string): string {
  const fallback = `/fotos/${baseName}.jpg`;
  if (!fs.existsSync(PHOTOS_DIR)) return fallback;

  const wanted = baseName.toLowerCase();
  const file = fs.readdirSync(PHOTOS_DIR).find((name) => {
    const ext = path.extname(name);
    return (
      IMAGE_EXT.test(name) &&
      path.basename(name, ext).toLowerCase() === wanted
    );
  });

  return file ? `/fotos/${encodeURIComponent(file)}` : fallback;
}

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

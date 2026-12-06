import type { Company } from "@/types";

/**
 * EMPRESAS DEL CARRUSEL
 * ---------------------
 * Copiá el logo a public/empresas/ y agregá una línea acá.
 * El orden de la lista es el orden en el carrusel: CIDAC, 4 logos chicos,
 * El Vitral, 4 logos chicos (y vuelve a empezar).
 */
export const companies: Company[] = [
  { id: "1", name: "CIDAC", logo: "/empresas/cidac.png" },
  { id: "2", name: "Bar Mágico", logo: "/empresas/bar_magico.jpg" },
  { id: "3", name: "Meriendas Mágicas", logo: "/empresas/meriendas_magicas.jpg" },
  { id: "4", name: "Siga al Conejo Blanco", logo: "/empresas/siga_al_conejo_blanco.png" },
  { id: "5", name: "Dei Quaranta", logo: "/empresas/dei_quaranta.jpg" },
  { id: "6", name: "El Vitral", logo: "/empresas/el_vitral.png" },
  { id: "7", name: "Valhöll Craft Beer", logo: "/empresas/valholl.jpg" },
  { id: "8", name: "Puerta Medrano", logo: "/empresas/puerta_medrano.jpg" },
  { id: "9", name: "Ana Bolena", logo: "/empresas/ana_bolena.jpg" },
  { id: "10", name: "Espacio García", logo: "/empresas/espacio_garcia.jpg" },
];

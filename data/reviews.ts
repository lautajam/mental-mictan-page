import type { Review } from "@/types";

/**
 * RESEÑAS
 * -------
 * rating: cantidad de estrellas (1 a 5).
 */
export const reviews: Review[] = [
  {
    id: "1",
    author: "marta barbat",
    rating: 5,
    text: "Increíble. Tuve la suerte de poder presenciar su acto de cerca, pero no hace falta acercarse para poder ver como atrapa al público. Realmente te hace creer en la magia.  Muy carismático con una dinámica actuación que te deja con ganas de más. Gran mentalista con un brillante futuro en la magia!.",
  },
  {
    id: "2",
    author: "Marcos Klz",
    rating: 5,
    text: "Un espectáculo increíble, de principio a fin. Una combinación de mentalismo y magia que te sorprende, te desconcierta y te deja pensando. Se nota el talento, la dedicación y la pasión detrás de cada presentación. ¡Lo recomiendo totalmente! Si tienen la oportunidad de verlo, no se lo pierdan.",
  },
  { 
    id: "3",
    author: "Guadalupe Buero",
    rating: 5,
    text: "ya fui a varios de sus shows y siempre me sorprendo. 10/10",
  },
];

export const reviewsSummary = {
  // Puntaje que aparece grande arriba (ej: 5.0)
  score: 5.0,
  // Número que aparece como "+N reseñas" (no hace falta que coincida
  // con la cantidad de cards que se muestran)
  total: 50,
};

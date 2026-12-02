import type { Review } from "@/types";

/**
 * RESEÑAS
 * -------
 * photo: foto de la persona. Copiá la imagen a public/fotos/resenas/
 *        y poné acá la ruta, por ejemplo "/fotos/resenas/maria.jpg".
 *        (Mejor si es cuadrada, ~120x120 px). Si la dejás vacía ("")
 *        se muestra la inicial del nombre.
 * rating: cantidad de estrellas (1 a 5).
 */
export const reviews: Review[] = [
  {
    id: "1",
    author: "María González",
    photo: "/fotos/resenas/resena-1.jpg",
    rating: 5,
    text: "Una experiencia increíble. Mictan logró sorprender a todos los invitados y generar momentos de mucha participación. Fue uno de los grandes momentos del evento.",
  },
  {
    id: "2",
    author: "Julián Rodríguez",
    photo: "/fotos/resenas/resena-2.jpg",
    rating: 5,
    text: "Excelente show, muy profesional y entretenido. Supo conectar con el público desde el primer momento. Lo volveríamos a contratar sin dudarlo.",
  },
  {
    id: "3",
    author: "Lucía Fernández",
    photo: "/fotos/resenas/resena-3.jpg",
    rating: 5,
    text: "Muy recomendable. Una propuesta original, dinámica y diferente. Los invitados quedaron sorprendidos y todavía siguen hablando de algunos efectos.",
  },
];

export const reviewsSummary = {
  // Puntaje que aparece grande arriba (ej: 5.0)
  score: 5.0,
  // Número que aparece como "+N reseñas" (no hace falta que coincida
  // con la cantidad de cards que se muestran)
  total: 50,
};

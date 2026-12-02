import type { Review } from "@/types";

export const reviews: Review[] = [
  {
    id: "1",
    author: "María González",
    initial: "M",
    date: "Hace 2 semanas",
    rating: 5,
    text: "Una experiencia increíble. Mictan logró sorprender a todos los invitados y generar momentos de mucha participación. Fue uno de los grandes momentos del evento.",
  },
  {
    id: "2",
    author: "Julián Rodríguez",
    initial: "J",
    date: "Hace 1 mes",
    rating: 5,
    text: "Excelente show, muy profesional y entretenido. Supo conectar con el público desde el primer momento. Lo volveríamos a contratar sin dudarlo.",
  },
  {
    id: "3",
    author: "Lucía Fernández",
    initial: "L",
    date: "Hace 2 meses",
    rating: 5,
    text: "Muy recomendable. Una propuesta original, dinámica y diferente. Los invitados quedaron sorprendidos y todavía siguen hablando de algunos efectos.",
  },
];

export const reviewsSummary = {
  score: 5.0,
  total: 3,
};

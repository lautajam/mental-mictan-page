import type { Show } from "@/types";

export const shows: Show[] = [
  {
    id: "1",
    slug: "central",
    number: "01",
    label: "CENTRAL",
    title: "Show Central de Mentalismo",
    icon: "mentalism",
    shortDescription:
      "El plato fuerte de tu evento: mentalismo y humor para todos tus invitados a la vez.",
    longDescription: [
      "Un show donde tus pensamientos y decisiones son los grandes protagonistas.",
      "Con momentos de sorpresa y participación, tus invitados viven algo diferente.",
    ],
    idealFor:
      "Salones, escenarios y fiestas donde todos miran juntos.",
  },
  {
    id: "2",
    slug: "recepcion",
    number: "02",
    label: "RECEPCIÓN",
    title: "Magia para Restos, Bares y Recepciones",
    icon: "bar",
    shortDescription:
      "Voy de mesa en mesa o de grupo en grupo mientras tus invitados esperan, charlan o comen.",
    longDescription: [
      "Magia de cerca que aparece entre los propios invitados, sin necesidad de escenario.",
      "Voy sorprendiendo a cada grupo sin cortar el ritmo ni las charlas del encuentro.",
    ],
    idealFor:
      "Restaurantes, bares, recepciones, cenas y eventos sociales.",
  },
  {
    id: "3",
    slug: "close-up",
    number: "03",
    label: "CLOSE-UP",
    title: "Show de Magia de cerca (Close-Up)",
    icon: "cards",
    shortDescription:
      "Magia y mentalismo a centímetros de los ojos, para un grupo reunido alrededor de la mesa.",
    longDescription: [
      "Todos se juntan alrededor y los efectos suceden prácticamente en sus propias manos.",
      "La cercanía hace que participen todo el tiempo y compartan juntos cada sorpresa.",
    ],
    idealFor:
      "Reuniones privadas y celebraciones con pocos invitados.",
  },
  {
    id: "4",
    slug: "corporativo",
    number: "04",
    label: "CORPORATIVO",
    title: "Show Corporativo a Medida",
    icon: "corporate",
    shortDescription:
      "Un show pensado para empresas, presentaciones de productos y fechas especiales.",
    longDescription: [
      "Para empresas y marcas que quieren sumar a su evento algo realmente diferente.",
      "Lo armo según su identidad, el objetivo del encuentro y el público que va a asistir.",
    ],
    idealFor:
      "Lanzamientos, aniversarios y encuentros institucionales.",
  },
];

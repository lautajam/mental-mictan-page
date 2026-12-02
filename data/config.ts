import type { SiteConfig } from "@/types";

/**
 * ============================================================
 *  WHATSAPP Y REDES SOCIALES  —  ARCHIVO PARA EDITAR
 * ============================================================
 *  Se cambia solo lo que está entre comillas (" " o ` `).
 *  No borres las comillas, las comas ni los nombres de la izquierda.
 *
 *  En los mensajes, lo que está entre llaves { } se completa solo
 *  (por ejemplo {show} se reemplaza por el nombre del show).
 *  No borres las llaves ni cambies lo de adentro.
 * ============================================================
 */
export const siteConfig: SiteConfig = {
  siteName: "Mictan",

  // ----------------------------------------------------------
  //  NÚMERO DE WHATSAPP
  //  Código de país + código de área + número.
  //  SIN "+", sin espacios, sin guiones, sin el 15.
  //  Ejemplo (celular de Buenos Aires): "5491123456789"
  // ----------------------------------------------------------
  whatsappNumber: "5491121583735",

  // ----------------------------------------------------------
  //  REDES SOCIALES
  //  Pegá la dirección completa del perfil.
  //  Ejemplo: "https://www.instagram.com/mictan"
  // ----------------------------------------------------------
  instagramUrl: "https://www.instagram.com/mentalmictan/",
  youtubeUrl: "https://www.youtube.com/@mentalmictan",
  facebookUrl: "#",

  // Link a las reseñas de Google (botón "Ver todas las opiniones")
  googleReviewsUrl: "#",

  // Mail de contacto (ícono de sobre del pie de página)
  email: "contacto@mentalmictan.com.ar",

  // ----------------------------------------------------------
  //  MENSAJES DE WHATSAPP
  // ----------------------------------------------------------

  // Botón "Contratar show" (barra de arriba), botón del inicio
  // y el ícono de WhatsApp del footer.
  defaultWhatsAppMessage: `Hola, Mictan. Estoy interesado/a en contratar un show para un evento. Me gustaría recibir información sobre disponibilidad y presupuestos.`,

  // Botón "Preguntá por tu zona" del mapa (pie de página).
  zoneWhatsAppMessage: `Hola, Mictan. Quería saber si trabajás en la zona de mi evento. Mi evento es en: `,

  // Botón "Hablemos de tu evento" que está debajo de las cards de shows.
  showsWhatsAppMessage: `Hola, Mictan. Estoy interesado/a en conocer las propuestas de shows para mi evento. ¿Podrías asesorarme y enviarme información sobre disponibilidad y presupuesto?`,

  // Botón "Contratar este show" dentro de cada show.
  // {show} = nombre del show elegido.
  showHireWhatsAppMessage: `Hola, Mictan. Quiero consultar por el siguiente show: {show}.

Quisiera recibir más información sobre disponibilidad y presupuesto.`,

  // Formulario de contacto. Se completa con lo que escribe la persona.
  // {nombre} {telefono} {evento} {fecha} {mensaje}
  contactFormWhatsAppMessage: `Hola, Mictan. Quisiera realizar una consulta.

*Nombre:* {nombre}
*Teléfono:* {telefono}
*Tipo de evento:* {evento}
*Fecha:* {fecha}

*Detalles de la propuesta:*
{mensaje}`,
};

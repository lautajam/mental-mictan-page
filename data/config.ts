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

  // Dirección del sitio (dominio), sin barra al final. La usa Google.
  siteUrl: "https://mentalmictan.com.ar",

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
  googleReviewsUrl:
    "https://www.google.com.ar/search?q=Mictan+%7C+Mago+%26+Mentalista&ludocid=17606385633460869748&lsig=AB86z5XQy0SD9bmt7SIXphhliiE_#lkt=LocalPoiPhotos&lrd=0x6974133760e61dcb:0xf456727374f9da74,1,,,,",

  // Mail de contacto (ícono de sobre del pie de página)
  email: "contacto@mentalmictan.com.ar",

  // ----------------------------------------------------------
  //  MENSAJES DE WHATSAPP
  // ----------------------------------------------------------

  // Botón "Contratar show" (barra de arriba), botón del inicio
  // y el ícono de WhatsApp del footer.
  defaultWhatsAppMessage: `Hola, Mictan. Me gustaría contar con vos en mi evento. ¿Me pasás disponibilidad y presupuesto?`,

  // Botón "Preguntá por tu zona" del mapa (pie de página).
  zoneWhatsAppMessage: `Hola, Mictan. Me gustaría traerte a mi evento y saber si trabajás en esa zona. El evento es en: `,

  // Botón "Hablemos de tu evento" que está debajo de las cards de shows.
  showsWhatsAppMessage: `Hola, Mictan. Me gustaría charlar con vos para que estés en mi evento. ¿Me ayudás a elegir la propuesta indicada?`,

  // Botón "Contratar este show" dentro de cada show.
  // {show} = nombre del show elegido.
  showHireWhatsAppMessage: `Hola, Mictan. Me interesa contratar tu propuesta: {show}.

¿Me pasás disponibilidad y presupuesto?`,

  // Formulario de contacto. Se completa con lo que escribe la persona.
  // {nombre} {telefono} {evento} {fecha} {mensaje}
  contactFormWhatsAppMessage: `Hola, Mictan. Me interesa tener tu show en mi evento. Te dejo los datos.

*Nombre:* {nombre}
*Teléfono:* {telefono}
*Tipo de evento:* {evento}
*Fecha:* {fecha}

*Detalles de la propuesta:*
{mensaje}`,
};

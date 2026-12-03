import { siteConfig } from "@/data/config";

/**
 * Datos estructurados (schema.org): información para Google, no se ve en la
 * página. A propósito no incluye reseñas ni puntaje: las actuales son de
 * ejemplo.
 */
export function StructuredData() {
  const url = siteConfig.siteUrl;
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.siteName,
    description:
      "Shows de magia y mentalismo para eventos sociales, privados y corporativos.",
    url,
    logo: `${url}/logo.svg`,
    image: `${url}/fotos/portada.jpg`,
    telephone: `+${siteConfig.whatsappNumber}`,
    email: siteConfig.email,
    founder: {
      "@type": "Person",
      name: "Lautaro J. A. Merino",
      alternateName: siteConfig.siteName,
      jobTitle: "Mago y mentalista",
    },
    areaServed: [
      "Ciudad Autónoma de Buenos Aires",
      "Zona Norte, Gran Buenos Aires",
      "Zona Oeste, Gran Buenos Aires",
      "Zona Sur, Gran Buenos Aires",
    ],
    // Links still set to "#" in data/config.ts are left out
    sameAs: [
      siteConfig.instagramUrl,
      siteConfig.youtubeUrl,
      siteConfig.facebookUrl,
    ].filter((link) => link.startsWith("http")),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

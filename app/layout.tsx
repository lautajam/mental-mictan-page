import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/data/config";
import { AnchorLinks } from "@/components/layout/AnchorLinks/AnchorLinks";
import { Splash } from "@/components/layout/Splash/Splash";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "700", "900"],
});

export const viewport: Viewport = {
  themeColor: "#0e0c0c",
};

const title = "Mictan | Mago & Mentalista";
const description =
  "Shows de magia y mentalismo para eventos sociales, privados y corporativos en Capital Federal y Zonas Norte, Oeste y Sur. Consultá disponibilidad.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  // Favicon: logo rojo y negro en navegadores con tema claro, logo blanco en los de tema oscuro
  // (apple-icon.png sigue en app/ para la pantalla de inicio del iPhone)
  icons: {
    icon: [
      { url: "/icono-tema-claro.svg", media: "(prefers-color-scheme: light)" },
      { url: "/icono-tema-oscuro.svg", media: "(prefers-color-scheme: dark)" },
    ],
  },
  // Preview shown when the link is shared (image: app/opengraph-image.jpg)
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    siteName: siteConfig.siteName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Splash />
        <AnchorLinks />
        {children}
      </body>
    </html>
  );
}

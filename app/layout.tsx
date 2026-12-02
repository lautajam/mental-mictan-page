import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Mictan | Mago & Mentalista",
  description:
    "Experiencias que desafían la lógica, despiertan el asombro y convierten cada evento en algo inolvidable. Shows de magia y mentalismo para eventos sociales, privados y corporativos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import { StructuredData } from "@/components/seo/StructuredData";
import { findPhoto } from "@/lib/photos";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { Hero } from "@/sections/Hero/Hero";
import { About } from "@/sections/About/About";
import { Shows } from "@/sections/Shows/Shows";
import { Companies } from "@/sections/Companies/Companies";
import { Gallery } from "@/sections/Gallery/Gallery";
import { Reviews } from "@/sections/Reviews/Reviews";
import { Contact } from "@/sections/Contact/Contact";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Navbar />
      <main>
        <Hero background={findPhoto("portada")} />
        <About />
        <Shows />
        <Companies />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

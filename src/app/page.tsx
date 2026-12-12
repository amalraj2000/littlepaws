import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { Products } from "@/components/Products";
import { Why, About, Gallery, Reviews, Delivery } from "@/components/WhyAbout";
import { Contact } from "@/components/Contact";
import { Footer, FloatingWhatsApp } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Delivery />
        <Categories />
        <Why />
        <About />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

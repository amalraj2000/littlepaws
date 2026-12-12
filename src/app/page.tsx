import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { Products } from "@/components/Products";
import { Why, About, Gallery, Reviews, Delivery } from "@/components/WhyAbout";
import { Contact } from "@/components/Contact";
import { Footer, FloatingWhatsApp } from "@/components/Footer";
import { getCatalogSafe } from "@/lib/catalog";

export default async function Home() {
  const { categories, products } = await getCatalogSafe();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products categories={categories} products={products} />
        <Delivery />
        <Categories categories={categories} products={products} />
        <Why />
        <About />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer categories={categories} />
      <FloatingWhatsApp />
    </>
  );
}

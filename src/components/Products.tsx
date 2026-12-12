"use client";
import { useState } from "react";
import Image from "next/image";
import { CATEGORIES, PRODUCTS, img, productMessage, waLink, type Product } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./Icons";

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={p.image.startsWith("/") ? p.image : img(p.image, 600)} alt={p.alt} fill loading="lazy" sizes="(min-width:1024px) 270px, (min-width:640px) 45vw, 90vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-extrabold tracking-wide text-amber-dark uppercase">{p.category}</p>
        <h3 className="mt-1 text-lg font-semibold text-forest">{p.name}</h3>
        <p className="mt-1 mb-4 text-sm text-ink/70">Price and availability: ask on WhatsApp</p>
        <a
          href={waLink(productMessage(p.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${p.name} on WhatsApp`}
          className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#0d6e3a]"
        >
          <WhatsAppIcon /> Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}

export function Products() {
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.categoryId === cat);
  const tabs = [{ id: "all", title: "All" }, ...CATEGORIES.map((c) => ({ id: c.id, title: c.title }))];
  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading eyebrow="Our Products" title="Shop by product type">
        Browse what Little Paws offers. Prices and current stock aren&apos;t listed online, so tap Enquire to ask the shop on WhatsApp.
      </SectionHeading>
      <div role="group" aria-label="Filter products by category" className="mb-8 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={cat === t.id}
            onClick={() => setCat(t.id)}
            className={`min-h-11 rounded-full px-5 py-2 font-bold transition ${cat === t.id ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/20 hover:bg-leaf"}`}
          >
            {t.title}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} products shown</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={`${p.categoryId}-${p.name}`} p={p} />)}
      </div>
    </section>
  );
}

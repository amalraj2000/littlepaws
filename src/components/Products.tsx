"use client";
import { useState } from "react";
import Image from "next/image";
import { CATEGORIES, PRODUCTS, img, productMessage, waLink, type Product } from "@/lib/data";
import { T } from "./LangProvider";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./Icons";

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
        <Image src={p.image.startsWith("/") ? p.image : img(p.image, 600)} alt={p.alt} fill loading="lazy" sizes="(min-width:1024px) 270px, (min-width:640px) 33vw, 50vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs font-extrabold tracking-wide text-amber-dark uppercase"><T>{p.category}</T></p>
        <h3 className="mt-1 text-base leading-tight font-semibold text-forest sm:text-lg"><T>{p.name}</T></h3>
        <p className="mt-1 mb-3 text-xs text-ink/70 sm:text-sm"><T>Ask for price & availability</T></p>
        <a
          href={waLink(productMessage(p.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${p.name} on WhatsApp`}
          className="mt-auto inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#128C4A] px-3 py-2 text-sm font-bold text-white transition hover:bg-[#0d6e3a]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" /> <T>Enquire</T>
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
    <section id="shop" className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <SectionHeading eyebrow="Our Products" title="Shop by product type">
        {"Browse what Little Paws offers. Prices and current stock aren't listed online, so tap Enquire to ask the shop on WhatsApp."}
      </SectionHeading>
      <div role="group" aria-label="Filter products by category" className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={cat === t.id}
            onClick={() => setCat(t.id)}
            className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 py-2 font-bold transition ${cat === t.id ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-forest/20 hover:bg-leaf"}`}
          >
            <T>{t.title}</T>
          </button>
        ))}
      </div>
      <p className="mb-4 text-center text-xs text-ink/50"><T>Photos are illustrative stock images.</T></p>
      <p className="sr-only" aria-live="polite">{list.length} products shown</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={`${p.categoryId}-${p.name}`} p={p} />)}
      </div>
    </section>
  );
}

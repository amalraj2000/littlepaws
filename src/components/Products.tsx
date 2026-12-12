"use client";
import { useState } from "react";
import Image from "next/image";
import { productMessage, waLink } from "@/lib/data";
import { ProductModal, srcOf } from "./ProductModal";
import { STATUSES } from "@/lib/status";
import type { CatalogCategory, CatalogProduct } from "@/lib/catalog";
import { SectionHeading } from "./SectionHeading";
import { T } from "./LangProvider";
import { WhatsAppIcon } from "./Icons";

const badge: Record<string, string> = {
  available: "bg-green-600 text-white",
  out_of_stock: "bg-red-600 text-white",
  coming_soon: "bg-blue-600 text-white",
};

function ProductCard({ p, onOpen }: { p: CatalogProduct; onOpen: () => void }) {
  const unoptimized = p.image.startsWith("/api/");
  const status = STATUSES.find((s) => s.value === p.status);
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div onClick={onOpen} className="relative aspect-square cursor-pointer overflow-hidden sm:aspect-[4/3]">
        <Image src={srcOf(p.image)} alt={p.alt} fill unoptimized={unoptimized} loading="lazy" sizes="(min-width:1024px) 270px, (min-width:640px) 33vw, 50vw" className="object-cover" />
        {p.images.length > 1 && <span className="absolute right-2 bottom-2 rounded-full bg-black/60 px-2 py-0.5 text-xs font-bold text-white">1/{p.images.length}</span>}
        {badge[p.status] && (
          <span className={`absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs font-extrabold ${badge[p.status]}`}>
            <T>{status?.label ?? ""}</T>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="text-xs font-extrabold tracking-wide text-amber-dark uppercase"><T>{p.category}</T></p>
        <h3 className="mt-1 text-base leading-tight font-semibold text-forest sm:text-lg">
          <button type="button" onClick={onOpen} aria-label={`View details for ${p.name}`} className="text-left hover:underline"><T>{p.name}</T></button>
        </h3>
        {p.details && (
          <div className="mt-1">
            <p className="line-clamp-2 text-xs whitespace-pre-line text-ink/70 [overflow-wrap:anywhere] sm:text-sm">{p.details}</p>
            {(p.details.length > 70 || p.details.includes("\n")) && (
              <button type="button" onClick={onOpen} aria-label={`More details about ${p.name}`} className="mt-0.5 text-xs font-extrabold text-forest underline-offset-2 hover:underline sm:text-sm">
                <T>More details</T> →
              </button>
            )}
          </div>
        )}
        <p className="mt-1 mb-3 text-xs font-bold text-ink/70 sm:text-sm">
          {p.price !== null ? <>₹{p.price.toLocaleString("en-IN")}</> : <T>Ask for price & availability</T>}
        </p>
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

export function Products({ categories, products }: { categories: CatalogCategory[]; products: CatalogProduct[] }) {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<CatalogProduct | null>(null);
  const list = cat === "all" ? products : products.filter((p) => String(p.categoryId) === cat);
  const tabs = [{ id: "all", title: "All" }, ...categories.map((c) => ({ id: String(c.id), title: c.title }))];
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
        {list.map((p) => <ProductCard key={p.id} p={p} onOpen={() => setOpen(p)} />)}
      </div>
      {open && <ProductModal product={open} onClose={() => setOpen(null)} />}
      {!list.length && <p className="py-10 text-center text-ink/60">No products in this category yet.</p>}
    </section>
  );
}

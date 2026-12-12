import Image from "next/image";
import { SAMPLE_PRODUCTS, img, productMessage, waLink, type Product } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./Icons";

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden">
        <Image src={img(p.image, 600)} alt={p.alt} fill loading="lazy" sizes="(min-width:1024px) 270px, (min-width:640px) 45vw, 90vw" className="object-cover" />
        <span className="absolute top-3 left-3 rounded-full bg-amber px-3 py-1 text-xs font-extrabold text-ink">Sample product</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-extrabold tracking-wide text-amber-dark uppercase">{p.category}</p>
        <h3 className="mt-1 text-xl font-semibold text-forest">{p.name}</h3>
        <dl className="mt-2 space-y-0.5 text-sm text-ink/70">
          <div className="flex gap-1"><dt className="font-bold">Price:</dt><dd>Ask on WhatsApp</dd></div>
          <div className="flex gap-1"><dt className="font-bold">Availability:</dt><dd>Please enquire</dd></div>
        </dl>
        <a
          href={waLink(productMessage(p.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${p.name} on WhatsApp`}
          className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-4 py-2 font-bold text-white transition hover:bg-[#0d6e3a]"
        >
          <WhatsAppIcon /> Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}

export function Products() {
  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading eyebrow="Featured Products" title="Popular pet picks">
        These are sample listings to show how the shop will look. Prices and stock are confirmed by the shop on WhatsApp.
      </SectionHeading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SAMPLE_PRODUCTS.map((p) => <ProductCard key={p.name} p={p} />)}
      </div>
    </section>
  );
}

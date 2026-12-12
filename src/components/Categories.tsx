import Image from "next/image";
import { CATEGORIES, img, waLink, type Category } from "@/lib/data";
import { T } from "./LangProvider";
import { SectionHeading } from "./SectionHeading";

function CategoryCard({ c }: { c: Category }) {
  const msg = `Hi Little Paws Pet Shop, I'd like to browse ${c.title} products. What do you have available?`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[4/3]">
        <Image src={c.image.startsWith("/") ? c.image : img(c.image, 800)} alt={c.alt} fill loading="lazy" sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 90vw" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-semibold text-forest"><T>{c.title}</T></h3>
        <p className="mt-1 text-sm text-ink/75"><T>{c.blurb}</T></p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {c.items.slice(0, 4).map((i) => (
            <li key={i} className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-bold text-ink/70"><T>{i}</T></li>
          ))}
          {c.items.length > 4 && <li className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-bold text-ink/70">+{c.items.length - 4} <T>more</T></li>}
        </ul>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label={`Browse ${c.title} products on WhatsApp`} className="mt-auto inline-flex items-center gap-1 pt-5 font-extrabold text-forest underline-offset-4 hover:underline">
          <T>Browse Products</T> <span aria-hidden="true" className="transition group-hover:translate-x-1">→</span>
        </a>
      </div>
    </article>
  );
}

export function Categories() {
  return (
    <section id="categories" className="bg-sand/60 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Shop by Category" title="Something for every pet">
          {"Tap a category to ask the shop what's currently available. Stock changes, so we confirm on WhatsApp."}
        </SectionHeading>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => <CategoryCard key={c.id} c={c} />)}
        </div>
      </div>
    </section>
  );
}

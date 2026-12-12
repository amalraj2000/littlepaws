import { DIRECTIONS_URL, GENERAL_MESSAGE, SHOP, waLink } from "@/lib/data";
import { Logo } from "./Navbar";
import { T } from "./LangProvider";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

import type { CatalogCategory } from "@/lib/catalog";

export function Footer({ categories }: { categories: CatalogCategory[] }) {
  return (
    <footer className="bg-forest-dark text-white/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm"><T>Pet food, accessories and everyday essentials for dogs, cats, fish and more, in Palazhi, Kozhikode.</T></p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-lg font-semibold text-white"><T>Quick links</T></h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[["#home", "Home"], ["#shop", "Shop"], ["#categories", "Categories"], ["#about", "About Us"], ["#contact", "Contact"]].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-amber"><T>{l}</T></a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg font-semibold text-white"><T>Categories</T></h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => <li key={c.id}><a href="#categories" className="hover:text-amber"><T>{c.title}</T></a></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="font-display text-lg font-semibold text-white"><T>Visit us</T></h2>
          <address className="mt-3 not-italic">{SHOP.address}</address>
          <p className="mt-2"><a href={`tel:${SHOP.phoneTel}`} className="font-bold hover:text-amber">{SHOP.phoneDisplay}</a></p>
          <p className="mt-2"><a href={`tel:${SHOP.phone2Tel}`} className="font-bold hover:text-amber">{SHOP.phone2Display}</a></p>
          <p className="mt-2"><T>Hours:</T> <T>{SHOP.hours}</T><br /><T>{SHOP.hoursSunday}</T></p>
          <p className="mt-2"><T>Home delivery: call or WhatsApp to order</T></p>
          <p className="mt-2"><a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber"><T>Get directions</T></a></p>
          <a href={waLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#128C4A] px-5 py-2 font-bold text-white hover:bg-[#0d6e3a]">
            <WhatsAppIcon /> <T>WhatsApp Us</T>
          </a>
          <p className="mt-3">
            <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-amber">
              <InstagramIcon /> @i.am.littlepaws
            </a>
          </p>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-2 border-t border-white/10 py-5 text-xs sm:flex-row sm:gap-6">
        <p>© 2026 {SHOP.name}. <T>All rights reserved.</T></p>
        <a href="/admin/login" className="inline-flex min-h-8 items-center rounded-full border border-white/30 px-3 py-1 font-bold hover:border-amber hover:text-amber"><T>Admin login</T></a>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink(GENERAL_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Little Paws on WhatsApp"
      className="fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#128C4A] text-white shadow-lg transition hover:scale-110 hover:bg-[#0d6e3a]"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}

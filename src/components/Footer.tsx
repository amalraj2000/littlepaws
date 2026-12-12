import { CATEGORIES, DIRECTIONS_URL, GENERAL_MESSAGE, SHOP, waLink } from "@/lib/data";
import { Logo } from "./Navbar";
import { InstagramIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="bg-forest-dark text-white/85">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm">Pet food, accessories and everyday essentials for dogs, cats, fish and more, in Palazhi, Kozhikode.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-lg font-semibold text-white">Quick links</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {[["#home", "Home"], ["#shop", "Shop"], ["#categories", "Categories"], ["#about", "About Us"], ["#contact", "Contact"]].map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-amber">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Categories</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((c) => <li key={c.id}><a href="#categories" className="hover:text-amber">{c.title}</a></li>)}
          </ul>
        </div>
        <div className="text-sm">
          <h2 className="font-display text-lg font-semibold text-white">Visit us</h2>
          <address className="mt-3 not-italic">{SHOP.address}</address>
          <p className="mt-2"><a href={`tel:${SHOP.phoneTel}`} className="font-bold hover:text-amber">{SHOP.phoneDisplay}</a></p>
          <p className="mt-2"><a href={`tel:${SHOP.phone2Tel}`} className="font-bold hover:text-amber">{SHOP.phone2Display}</a></p>
          <p className="mt-2">Hours: {SHOP.hours}<br />{SHOP.hoursSunday}</p>
          <p className="mt-2">Home delivery: call or WhatsApp to order</p>
          <p className="mt-2"><a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-amber">Get directions</a></p>
          <a href={waLink(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#128C4A] px-5 py-2 font-bold text-white hover:bg-[#0d6e3a]">
            <WhatsAppIcon /> WhatsApp Us
          </a>
          <p className="mt-3">
            <a href={SHOP.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-amber">
              <InstagramIcon /> @i.am.littlepaws
            </a>
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© 2026 {SHOP.name}. All rights reserved.</p>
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

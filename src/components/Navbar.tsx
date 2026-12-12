"use client";
import { useState } from "react";
import { Paw, WhatsAppIcon } from "./Icons";
import { ButtonLink } from "./Button";
import { GENERAL_MESSAGE, SHOP, waLink } from "@/lib/data";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#shop", label: "Shop" },
  { href: "#categories", label: "Categories" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? "bg-amber text-forest-dark" : "bg-forest text-amber"}`}>
        <Paw className="h-6 w-6" />
      </span>
      <span className={`font-display text-xl font-semibold leading-none ${light ? "text-white" : "text-forest"}`}>
        Little Paws
        <span className={`block text-[11px] font-medium tracking-widest uppercase ${light ? "text-white/70" : "text-ink/60"}`}>Pet Shop</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#home" aria-label={`${SHOP.name} home`}><Logo /></a>
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-bold text-ink/80 transition hover:text-forest">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external className="hidden !px-4 !py-2 sm:inline-flex">
            <WhatsAppIcon /> WhatsApp Us
          </ButtonLink>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl text-forest md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-forest/10 bg-cream px-4 pb-5 md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg py-3 text-lg font-bold text-ink">{l.label}</a>
              </li>
            ))}
          </ul>
          <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external className="mt-2 w-full">
            <WhatsAppIcon /> WhatsApp Us
          </ButtonLink>
        </div>
      )}
    </header>
  );
}

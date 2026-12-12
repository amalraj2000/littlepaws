"use client";
import { useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { ButtonLink } from "./Button";
import { TopBar } from "./TopBar";
import { LangToggle, T } from "./LangProvider";
import { GENERAL_MESSAGE, SHOP, waLink } from "@/lib/data";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#shop", label: "Shop" },
  { href: "#categories", label: "Categories" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  const ink = light ? "text-cream" : "text-[#3b4457]";
  return (
    <span className={`flex items-center gap-2.5 ${ink}`}>
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" fill="currentColor" aria-hidden="true">
        <ellipse cx="11" cy="31" rx="6" ry="8.5" transform="rotate(-18 11 31)" />
        <ellipse cx="24" cy="17" rx="6.5" ry="9.5" transform="rotate(-6 24 17)" />
        <ellipse cx="41" cy="17" rx="6.5" ry="9.5" transform="rotate(8 41 17)" />
        <ellipse cx="54" cy="31" rx="6" ry="8.5" transform="rotate(20 54 31)" />
        <path d="M32 27c9 0 19 8 19 17 0 7-6 10-11 10-3 0-5-1-8-1s-5 1-8 1c-5 0-11-3-11-10 0-9 10-17 19-17Z" />
      </svg>
      <span className="font-logo whitespace-nowrap leading-[0.95] font-extrabold uppercase">
        <span className="block text-base tracking-wide sm:text-lg">Little Paws</span>
        <span className="block text-[10px] font-bold tracking-[0.3em]">Pet Shop</span>
      </span>
    </span>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-cream/95 backdrop-blur">
      <TopBar />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#home" aria-label={`${SHOP.name} home`}><Logo /></a>
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-bold text-ink/80 transition hover:text-forest"><T>{l.label}</T></a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LangToggle />
          <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external className="!px-3 !py-2 sm:!px-4" >
            <WhatsAppIcon /> <span className="max-sm:sr-only"><T>WhatsApp Us</T></span>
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
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-lg py-3 text-lg font-bold text-ink"><T>{l.label}</T></a>
              </li>
            ))}
          </ul>
          <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external className="mt-2 w-full">
            <WhatsAppIcon /> <T>WhatsApp Us</T>
          </ButtonLink>
        </div>
      )}
    </header>
  );
}

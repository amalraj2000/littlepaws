import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Navbar";
import { T } from "@/components/LangProvider";
import { ButtonLink } from "@/components/Button";
import { WhatsAppIcon } from "@/components/Icons";
import { GENERAL_MESSAGE, waLink } from "@/lib/data";

export const metadata: Metadata = { title: "Page not found | Little Paws Pet Shop" };

function Dog() {
  return (
    <svg viewBox="0 0 200 200" className="hop h-40 w-40 sm:h-56 sm:w-56" role="img" aria-label="A happy cartoon dog wagging its tail">
      <ellipse cx="100" cy="190" rx="55" ry="7" fill="#26302b" opacity=".12" />
      <g className="anim wag"><path d="M150 140 Q185 110 175 80" stroke="#c98a4b" strokeWidth="14" strokeLinecap="round" fill="none" /></g>
      <ellipse cx="100" cy="148" rx="48" ry="36" fill="#d9a066" />
      <ellipse cx="70" cy="180" rx="14" ry="9" fill="#c98a4b" /><ellipse cx="130" cy="180" rx="14" ry="9" fill="#c98a4b" />
      <circle cx="100" cy="88" r="46" fill="#e5b07a" />
      <g className="anim earflap"><ellipse cx="55" cy="82" rx="16" ry="32" fill="#8a5a2b" transform="rotate(12 55 82)" /></g>
      <g className="anim earflap"><ellipse cx="145" cy="82" rx="16" ry="32" fill="#8a5a2b" transform="rotate(-12 145 82)" /></g>
      <ellipse cx="100" cy="104" rx="26" ry="20" fill="#f6dfc0" />
      <g className="anim blink"><circle cx="82" cy="82" r="6" fill="#26302b" /><circle cx="118" cy="82" r="6" fill="#26302b" /></g>
      <circle cx="84" cy="80" r="1.8" fill="#fff" /><circle cx="120" cy="80" r="1.8" fill="#fff" />
      <ellipse cx="100" cy="97" rx="9" ry="6.5" fill="#26302b" />
      <path d="M100 103 V110 M100 110 Q90 118 84 110 M100 110 Q110 118 116 110" stroke="#26302b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <g className="anim pant"><path d="M94 112 Q100 134 106 112 Z" fill="#ef6f7f" /></g>
    </svg>
  );
}

function Cat() {
  return (
    <svg viewBox="0 0 200 200" className="hop h-40 w-40 [animation-delay:.5s] sm:h-56 sm:w-56" role="img" aria-label="A curious cartoon cat swishing its tail">
      <ellipse cx="100" cy="190" rx="55" ry="7" fill="#26302b" opacity=".12" />
      <g className="anim swish"><path d="M55 150 Q15 140 22 95" stroke="#4a5568" strokeWidth="13" strokeLinecap="round" fill="none" /></g>
      <ellipse cx="100" cy="148" rx="46" ry="36" fill="#5b667a" />
      <ellipse cx="72" cy="180" rx="13" ry="8" fill="#f3efe6" /><ellipse cx="128" cy="180" rx="13" ry="8" fill="#f3efe6" />
      <ellipse cx="100" cy="158" rx="22" ry="22" fill="#f3efe6" />
      <g className="anim twitch"><path d="M62 62 L58 18 L92 46 Z" fill="#5b667a" /><path d="M66 54 L65 32 L82 46 Z" fill="#f4a9b4" /></g>
      <path d="M138 62 L142 18 L108 46 Z" fill="#5b667a" /><path d="M134 54 L135 32 L118 46 Z" fill="#f4a9b4" />
      <ellipse cx="100" cy="86" rx="46" ry="42" fill="#5b667a" />
      <path d="M100 48 V68" stroke="#4a5568" strokeWidth="4" strokeLinecap="round" /><path d="M86 52 V64 M114 52 V64" stroke="#4a5568" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="100" cy="102" rx="22" ry="16" fill="#f3efe6" />
      <g className="anim blink"><ellipse cx="80" cy="84" rx="7" ry="9" fill="#f2c94c" /><ellipse cx="120" cy="84" rx="7" ry="9" fill="#f2c94c" /><ellipse cx="80" cy="84" rx="2.5" ry="7" fill="#26302b" /><ellipse cx="120" cy="84" rx="2.5" ry="7" fill="#26302b" /></g>
      <path d="M96 97 H104 L100 102 Z" fill="#e87a8c" />
      <path d="M100 102 Q93 110 87 105 M100 102 Q107 110 113 105" stroke="#26302b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M70 100 L42 94 M70 106 L42 108 M130 100 L158 94 M130 106 L158 108" stroke="#f3efe6" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center px-4">
        <Link href="/" aria-label="Little Paws Pet Shop home"><Logo /></Link>
      </header>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-10 text-center">
        <div className="flex items-end justify-center gap-2 sm:gap-6">
          <Dog />
          <p className="font-display text-7xl font-semibold text-forest sm:text-9xl" aria-hidden="true">404</p>
          <Cat />
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-forest sm:text-4xl"><T>Oops! This page ran off.</T></h1>
        <p className="mt-3 max-w-md text-ink/75"><T>{"We sniffed everywhere but couldn't find the page you were looking for. Let's get you back to the shop."}</T></p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/"><T>Back to Home</T></ButtonLink>
          <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external><WhatsAppIcon /> <T>WhatsApp Us</T></ButtonLink>
        </div>
      </main>
    </div>
  );
}

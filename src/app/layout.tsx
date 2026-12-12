import type { Metadata, Viewport } from "next";
import { Nunito, Fredoka, Playfair_Display, Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/components/LangProvider";
import { SHOP } from "@/lib/data";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-logo", subsets: ["latin"], display: "swap" });
const notoMl = Noto_Sans_Malayalam({ variable: "--font-ml", subsets: ["malayalam"], display: "swap" });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"], display: "swap" });

const title = "Little Paws Pet Shop | Pet Food & Accessories in Kozhikode";
const description =
  "Little Paws Pet Shop in Palazhi, Pantheeramkavu, Kozhikode: pet food, toys, accessories and aquarium supplies for dogs, cats, fish and more. Enquire on WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["pet shop Kozhikode", "dog food Kozhikode", "cat food", "aquarium accessories", "Pantheeramkavu", "Palazhi"],
  openGraph: { title, description, type: "website", locale: "en_IN", siteName: SHOP.name },
};

export const viewport: Viewport = { themeColor: "#1f5a3b" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PetStore",
  name: SHOP.name,
  telephone: SHOP.phoneTel,
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "13:00" },
  ],
  sameAs: [SHOP.instagram],
  founder: { "@type": "Person", name: SHOP.owner },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Palazhi, Pantheeramkavu",
    addressLocality: "Kozhikode",
    addressRegion: "Kerala",
    postalCode: "673014",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${fredoka.variable} ${playfair.variable} ${notoMl.variable}`}>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}

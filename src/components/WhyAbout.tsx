import Image from "next/image";
import { DELIVERY_MESSAGE, SHOP, SHOP_PHOTOS, waLink } from "@/lib/data";
import { T } from "./LangProvider";
import { SectionHeading } from "./SectionHeading";
import { ButtonLink } from "./Button";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

const FEATURES = [
  { icon: "🐾", title: "Products for Different Pets", text: "Essentials for dogs, cats, fish, and more." },
  { icon: "🦴", title: "Everyday Pet Essentials", text: "Food, toys, accessories, and care products." },
  { icon: "💬", title: "Friendly Assistance", text: "Contact the shop to ask about products and availability." },
  { icon: "📍", title: "Local Pet Shop", text: "Conveniently located in Palazhi, Pantheeramkavu, Kozhikode." },
];

export function Delivery() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-amber/25 p-8 text-center ring-1 ring-amber/40 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-amber-dark uppercase"><T>Home Delivery Available</T></p>
          <h2 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl"><T>Order by call or WhatsApp</T></h2>
          <p className="mt-2 max-w-xl text-ink/80">
            <T>{"Can't visit the shop? Call or chat on WhatsApp to place your order for home delivery."}</T>{" "}
            <T>Shop hours:</T> <T>{SHOP.hours}</T>, <T>{SHOP.hoursSunday}</T>. <T>Prices and delivery details are confirmed by the shop when you order.</T>
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
          <ButtonLink href={waLink(DELIVERY_MESSAGE)} variant="whatsapp" external><WhatsAppIcon /> <T>Order on WhatsApp</T></ButtonLink>
          <ButtonLink href={`tel:${SHOP.phoneTel}`} variant="outline"><PhoneIcon /> <T>Call</T> {SHOP.phoneDisplay}</ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="bg-forest py-16 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-extrabold tracking-widest text-amber uppercase"><T>Why Choose Little Paws?</T></p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl"><T>Your neighbourhood pet shop</T></h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 transition duration-300 hover:-translate-y-1 hover:bg-white/15">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber text-2xl" aria-hidden="true">{f.icon}</span>
              <h3 className="mt-4 text-xl font-semibold"><T>{f.title}</T></h3>
              <p className="mt-1 text-white/80"><T>{f.text}</T></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border-8 border-white shadow-xl">
          <Image src="/shop/storefront.jpg" alt="Little Paws Pet Shop storefront in Palazhi, Kozhikode" fill loading="lazy" sizes="(min-width:768px) 540px, 90vw" className="object-cover" />
        </div>
      </div>
      <div>
        <SectionHeadingLeft />
        <p className="mt-4 text-ink/80">
          <T>Little Paws Pet Shop helps pet owners find food, accessories, and everyday essentials for their beloved animals, whether you share your home with a dog, a cat, a bird, a tank of fish, or another small companion. Feeding, grooming and aquarium set-up questions are always welcome.</T>
        </p>
        <p className="mt-3 text-ink/80">
          <T>The shop is owned by Salil V and is located in Palazhi, Pantheeramkavu, Kozhikode, near Bharath Petrol Pump. Drop in, or message on WhatsApp to ask about products and availability.</T>
        </p>
        <div className="mt-6"><ButtonLink href="#contact" variant="accent"><T>Get in Touch</T></ButtonLink></div>
      </div>
    </section>
  );
}

function SectionHeadingLeft() {
  return (
    <>
      <p className="text-sm font-extrabold tracking-widest text-amber-dark uppercase"><T>About Us</T></p>
      <h2 className="mt-2 text-3xl font-semibold text-forest sm:text-4xl"><T>A Little More Love for Every Paw.</T></h2>
    </>
  );
}

export function Gallery() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <SectionHeading eyebrow="Inside the Shop" title="Come say hello" />
      <div className="grid gap-4 sm:grid-cols-3">
        {SHOP_PHOTOS.map((p) => (
          <div key={p.src} className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-md">
            <Image src={p.src} alt={p.alt} fill loading="lazy" sizes="(min-width:640px) 33vw, 90vw" className="object-cover transition duration-500 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <section className="bg-sand/60 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading eyebrow="Customer Reviews" title="Kind words from pet parents" />
        <div className="grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <figure key={i} className="rounded-3xl border-2 border-dashed border-forest/25 bg-white/70 p-6">
              <blockquote className="text-ink/60 italic"><T>Customer feedback will appear here once genuine reviews are collected.</T></blockquote>
              <figcaption className="mt-4 text-sm font-bold text-ink/50"><T>Placeholder, not a real review</T></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ButtonLink } from "./Button";
import { Paw, WhatsAppIcon } from "./Icons";
import { GENERAL_MESSAGE, IMAGES, SHOP, img, waLink } from "@/lib/data";

const HIGHLIGHTS = ["Food & Nutrition", "Toys & Accessories", "Care for Every Pet", "Home Delivery"];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <Paw className="floaty absolute -left-6 top-24 h-24 w-24 text-forest/5" />
      <Paw className="floaty absolute bottom-10 right-1/3 h-16 w-16 text-amber/20" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-8 md:grid-cols-2 md:py-20">
        <div className="rise">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-1.5 text-sm font-bold text-forest">
            <Paw className="h-4 w-4" /> Pet shop in Palazhi, Kozhikode
          </p>
          <h1 className="text-4xl leading-[1.1] font-semibold text-forest sm:text-5xl lg:text-6xl">
            Everything Your Pet Needs, <span className="text-amber-dark">All in One Place.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/80">
            From nutritious food to playful toys and everyday essentials, Little Paws helps you give your pets the care, comfort, and happiness they deserve.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#shop">Explore Products</ButtonLink>
            <ButtonLink href={waLink(GENERAL_MESSAGE)} variant="whatsapp" external>
              <WhatsAppIcon /> Contact Us on WhatsApp
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-bold text-forest">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2"><Paw className="h-4 w-4 text-amber-dark" />{h}</li>
            ))}
          </ul>
          <p className="mt-5 inline-block rounded-2xl bg-amber/25 px-4 py-2 text-sm font-bold text-forest-dark">
            Open {SHOP.hours} · {SHOP.hoursSunday}<br />Home delivery: call or WhatsApp to order
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-lg pb-4 md:pb-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] border-8 border-white shadow-xl">
            <Image src={img(IMAGES.heroDogCat, 1000)} alt="A corgi and a small terrier running happily together" fill priority sizes="(min-width:768px) 480px, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-2 -left-2 w-28 overflow-hidden rounded-3xl border-4 border-white shadow-lg sm:-left-6 sm:w-36">
            <Image src={img(IMAGES.cat, 400)} alt="A black and white cat looking at the camera" width={400} height={300} className="aspect-square object-cover" />
          </div>
          <div className="absolute -right-2 top-4 w-24 overflow-hidden rounded-full border-4 border-white shadow-lg sm:-right-6 sm:w-32">
            <Image src={img(IMAGES.clownfish, 400)} alt="A clownfish swimming in an aquarium" width={400} height={400} className="aspect-square object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

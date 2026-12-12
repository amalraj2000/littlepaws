"use client";
import { useState } from "react";
import { DIRECTIONS_URL, MAP_EMBED_URL, SHOP, waLink } from "@/lib/data";
import { ButtonLink } from "./Button";
import { InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { T, useLang } from "./LangProvider";
import { SectionHeading } from "./SectionHeading";

const field = "mt-1 w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-ink focus:border-forest";

export function Contact() {
  const { tr } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = `Hi Little Paws Pet Shop, my name is ${form.name}. ${form.message}\nMy phone number: ${form.phone}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
      <SectionHeading eyebrow="Visit or Contact" title="Find Little Paws">
        {"Want to know a price or whether something is in stock? Message the shop on WhatsApp and they'll get back to you."}
      </SectionHeading>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-forest/5">
            <h3 className="text-2xl font-semibold text-forest">{SHOP.name}</h3>
            <p className="mt-1 text-ink/70"><T>Owner:</T> <T>{SHOP.owner}</T></p>
            <address className="mt-4 flex gap-3 not-italic"><PinIcon className="mt-1 h-5 w-5 shrink-0 text-amber-dark" />{SHOP.address}</address>
            <p className="mt-3 flex items-center gap-3">
              <PhoneIcon className="h-5 w-5 shrink-0 text-amber-dark" />
              <a href={`tel:${SHOP.phoneTel}`} className="font-bold text-forest underline-offset-4 hover:underline">{SHOP.phoneDisplay}</a>
              <span aria-hidden="true">·</span>
              <a href={`tel:${SHOP.phone2Tel}`} className="font-bold text-forest underline-offset-4 hover:underline">{SHOP.phone2Display}</a>
            </p>
            <p className="mt-2 text-sm text-ink/70"><T>{SHOP.landmark}</T></p>
            <p className="mt-3"><span className="font-bold"><T>Hours:</T></span> <T>{SHOP.hours}</T><br /><T>{SHOP.hoursSunday}</T></p>
            <p className="mt-1"><span className="font-bold"><T>Home delivery:</T></span> <T>order by call or WhatsApp</T></p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <ButtonLink href={waLink()} variant="whatsapp" external><WhatsAppIcon /> <T>WhatsApp</T></ButtonLink>
              <ButtonLink href={`tel:${SHOP.phoneTel}`} variant="outline"><PhoneIcon /> <T>Call</T></ButtonLink>
              <ButtonLink href={DIRECTIONS_URL} variant="accent" external><PinIcon /> <T>Get Directions</T></ButtonLink>
              <ButtonLink href={SHOP.instagram} variant="outline" external><InstagramIcon /> Instagram</ButtonLink>
            </div>
          </div>
          <form onSubmit={submit} className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-forest/5">
            <h3 className="text-xl font-semibold text-forest"><T>Send an enquiry</T></h3>
            <p className="mt-1 text-sm text-ink/70"><T>This opens WhatsApp with your message ready to send to the shop.</T></p>
            <label className="mt-4 block text-sm font-bold"><T>Name</T>
              <input required className={field} value={form.name} onChange={set("name")} autoComplete="name" />
            </label>
            <label className="mt-3 block text-sm font-bold"><T>Phone number</T>
              <input required type="tel" inputMode="tel" className={field} value={form.phone} onChange={set("phone")} autoComplete="tel" />
            </label>
            <label className="mt-3 block text-sm font-bold"><T>Message</T>
              <textarea required rows={3} className={field} value={form.message} onChange={set("message")} placeholder={tr("Which product are you looking for?")} />
            </label>
            <button type="submit" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-2.5 font-bold text-white transition hover:bg-[#0d6e3a]">
              <WhatsAppIcon /> <T>Continue on WhatsApp</T>
            </button>
          </form>
        </div>
        <div className="min-h-80 overflow-hidden rounded-3xl border-8 border-white shadow-md">
          <iframe title={`Map showing ${SHOP.name} at ${SHOP.plusCode}, Palazhi, Pantheeramkavu`} src={MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-80 w-full" />
        </div>
      </div>
    </section>
  );
}

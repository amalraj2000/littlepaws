"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { img, orderMessage, waLink } from "@/lib/data";
import { STATUSES } from "@/lib/status";
import type { CatalogProduct } from "@/lib/catalog";
import { T } from "./LangProvider";
import { WhatsAppIcon } from "./Icons";

const badge: Record<string, string> = {
  available: "bg-green-600 text-white",
  out_of_stock: "bg-red-600 text-white",
  coming_soon: "bg-blue-600 text-white",
};

export const srcOf = (image: string, w = 600) => (/^(\/|https?:)/.test(image) ? image : img(image, w));

export function ProductModal({ product, onClose }: { product: CatalogProduct; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const photos = product.images.length ? product.images : [product.image];
  const status = STATUSES.find((s) => s.value === product.status);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function go(i: number) {
    const t = track.current;
    if (!t) return;
    const next = (i + photos.length) % photos.length;
    t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
    setIndex(next);
  }

  return (
    <dialog
      ref={ref}
      aria-label={product.name}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      className="m-auto max-h-[92vh] w-[min(94vw,56rem)] overflow-hidden rounded-3xl bg-white p-0 shadow-2xl backdrop:bg-black/60"
    >
      <div className="grid max-h-[92vh] overflow-y-auto md:grid-cols-2">
        <div className="relative bg-sand">
          <div
            ref={track}
            onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {photos.map((p, i) => (
              <div key={p} className="relative aspect-square w-full shrink-0 snap-center">
                <Image
                  src={srcOf(p, 900)}
                  alt={`${product.alt} (${i + 1} of ${photos.length})`}
                  fill
                  unoptimized={p.startsWith("/api/")}
                  sizes="(min-width:768px) 450px, 94vw"
                  className="object-cover"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
          {photos.length > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className="absolute top-1/2 left-2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-xl shadow hover:bg-white">‹</button>
              <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className="absolute top-1/2 right-2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-xl shadow hover:bg-white">›</button>
              <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                {photos.map((p, i) => (
                  <button key={p} type="button" aria-label={`Show photo ${i + 1}`} aria-current={i === index} onClick={() => go(i)} className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2.5 bg-white/60"}`} />
                ))}
              </div>
            </>
          )}
        </div>
        <div className="flex flex-col px-6 pt-6 pb-0">
          <button type="button" onClick={onClose} aria-label="Close" className="absolute top-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-2xl shadow hover:bg-white">×</button>
          <p className="text-xs font-extrabold tracking-wide text-amber-dark uppercase"><T>{product.category}</T></p>
          <h2 className="mt-1 text-2xl font-semibold text-forest sm:text-3xl"><T>{product.name}</T></h2>
          {badge[product.status] && (
            <span className={`mt-2 w-fit rounded-full px-3 py-1 text-xs font-extrabold ${badge[product.status]}`}><T>{status?.label ?? ""}</T></span>
          )}
          <p className="mt-4 text-2xl font-extrabold text-ink">
            {product.price !== null ? <>₹{product.price.toLocaleString("en-IN")}</> : <span className="text-base font-bold text-ink/70"><T>Ask for price & availability</T></span>}
          </p>
          {product.details && (
            <div className="mt-4">
              <h3 className="text-sm font-extrabold tracking-wide text-forest uppercase"><T>Details</T></h3>
              <p className="mt-1 text-ink/80 [overflow-wrap:anywhere] whitespace-pre-line">{product.details}</p>
            </div>
          )}
          <div className="sticky bottom-0 -mx-6 mt-6 bg-white px-6 pt-3 pb-4 shadow-[0_-8px_12px_-8px_rgba(0,0,0,0.15)] md:static md:mt-auto md:shadow-none">
            <a
              href={waLink(orderMessage(product.name, product.price))}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#128C4A] px-6 py-3 font-bold text-white transition hover:bg-[#0d6e3a]"
            >
              <WhatsAppIcon /> <T>Order on WhatsApp</T>
            </a>
            <p className="mt-2 text-center text-xs text-ink/60"><T>The shop confirms price and availability on WhatsApp.</T></p>
          </div>
        </div>
      </div>
    </dialog>
  );
}

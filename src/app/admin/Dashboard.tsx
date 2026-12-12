"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import { logoutAction, uploadImage, discardUploads, saveProduct, deleteProduct, saveCategory, deleteCategory, addAdmin, deleteAdmin, resetAdminPassword, changeOwnPassword } from "./actions";
import { STATUSES } from "@/lib/status";
import type { AdminUser, CatalogCategory, CatalogProduct } from "@/lib/catalog";
import { Paw } from "@/components/Icons";

const input = "mt-1 w-full rounded-xl border border-forest/20 bg-white px-3 py-3 text-base text-ink focus:border-forest";
const btn = "inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2 text-sm font-bold transition disabled:opacity-60";

const statusLabel = (v: string) => STATUSES.find((s) => s.value === v)?.label ?? v;
const statusColor: Record<string, string> = {
  available: "bg-green-100 text-green-800",
  out_of_stock: "bg-red-100 text-red-800",
  coming_soon: "bg-blue-100 text-blue-800",
  enquire: "bg-sand text-ink/70",
};

/** Shrinks a chosen photo in the browser and returns it as a JPEG data URL. */
async function compress(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  let q = 0.82;
  let out = canvas.toDataURL("image/jpeg", q);
  while (out.length > 900_000 && q > 0.4) {
    q -= 0.1;
    out = canvas.toDataURL("image/jpeg", q);
  }
  return out;
}

function PhotoField({ current, onChange }: { current: string; onChange: (dataUrl: string) => void }) {
  const [preview, setPreview] = useState(current);
  const [err, setErr] = useState("");
  return (
    <div>
      <span className="block text-sm font-bold">Photo</span>
      <div className="mt-1 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {preview ? <img src={preview} alt="Selected photo preview" className="h-20 w-20 rounded-xl object-cover" /> : <span className="grid h-20 w-20 place-items-center rounded-xl bg-sand text-forest/40"><Paw className="h-8 w-8" /></span>}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          aria-label="Choose a photo"
          className="text-sm"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            try {
              const data = await compress(f);
              setPreview(data);
              onChange(data);
              setErr("");
            } catch {
              setErr("Could not read that image.");
            }
          }}
        />
      </div>
      {err && <p className="mt-1 text-sm text-red-700">{err}</p>}
    </div>
  );
}

function PhotosField({ photos, setPhotos, onUploaded }: { photos: string[]; setPhotos: (p: string[]) => void; onUploaded: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const move = (i: number, d: number) => {
    const next = [...photos];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    setPhotos(next);
  };
  return (
    <div>
      <span className="block text-sm font-bold">Photos <span className="font-normal text-ink/60">(first one is the cover, up to 8)</span></span>
      <ul className="mt-2 grid grid-cols-3 gap-2">
        {photos.map((u, i) => (
          <li key={u} className="relative overflow-hidden rounded-xl bg-sand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={u} alt={`Photo ${i + 1}`} className="aspect-square w-full object-cover" />
            {i === 0 && <span className="absolute top-1 left-1 rounded-full bg-amber px-2 py-0.5 text-[10px] font-extrabold">Cover</span>}
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-black/55 px-1 py-0.5 text-white">
              <button type="button" aria-label="Move earlier" onClick={() => move(i, -1)} disabled={i === 0} className="px-2.5 py-1 disabled:opacity-30">←</button>
              <button type="button" aria-label="Remove photo" onClick={() => setPhotos(photos.filter((x) => x !== u))} className="px-2.5 py-1 font-bold">×</button>
              <button type="button" aria-label="Move later" onClick={() => move(i, 1)} disabled={i === photos.length - 1} className="px-2.5 py-1 disabled:opacity-30">→</button>
            </div>
          </li>
        ))}
        {photos.length < 8 && (
          <li>
            <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed border-forest/30 text-center text-sm font-bold text-forest hover:bg-leaf">
              {busy ? "Uploading…" : "+ Add photos"}
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                disabled={busy}
                onChange={async (e) => {
                  const files = [...(e.target.files ?? [])].slice(0, 8 - photos.length);
                  e.target.value = "";
                  if (!files.length) return;
                  setBusy(true);
                  setErr("");
                  const added: string[] = [];
                  for (const f of files) {
                    try {
                      const r = await uploadImage(await compress(f));
                      if (r.ok) { added.push(r.url); onUploaded(r.url); } else setErr(r.error);
                    } catch {
                      setErr("Could not read one of the images.");
                    }
                  }
                  setPhotos([...photos, ...added]);
                  setBusy(false);
                }}
              />
            </label>
          </li>
        )}
      </ul>
      {err && <p className="mt-1 text-sm text-red-700">{err}</p>}
    </div>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="flex max-h-[100dvh] w-full max-w-lg flex-col overflow-y-auto bg-white px-4 pb-0 sm:max-h-[92vh] sm:rounded-3xl sm:px-6">
        <div className="sticky top-0 z-10 -mx-4 mb-3 flex items-center justify-between bg-white px-4 py-3 sm:-mx-6 sm:px-6">
          <h2 className="text-xl font-semibold text-forest">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full text-2xl text-ink/60 hover:bg-sand">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ProductForm({ product, categories, onDone }: { product: CatalogProduct | null; categories: CatalogCategory[]; onDone: () => void }) {
  const [photos, setPhotos] = useState<string[]>(product?.images ?? []);
  const [fresh, setFresh] = useState<string[]>([]);
  const [price, setPrice] = useState(product?.price != null ? String(product.price) : "");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("images", JSON.stringify(photos));
        start(async () => {
          const r = await saveProduct(fd);
          if (r.ok) onDone();
          else setError(r.error);
        });
      }}
      className="space-y-4"
    >
      <input type="hidden" name="id" value={product?.id ?? ""} />
      <label className="block text-sm font-bold">Product name
        <input name="name" required maxLength={120} defaultValue={product?.name} className={input} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-bold">Category
          <select name="categoryId" required defaultValue={product?.categoryId ?? categories[0]?.id} className={input}>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-bold">Status
          <select name="status" defaultValue={product?.status ?? "enquire"} className={input}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-bold">Price in ₹ (optional)
        <input
          name="price"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={8}
          autoComplete="off"
          value={price}
          onChange={(e) => setPrice(e.target.value.replace(/\D/g, ""))}
          onKeyDown={(e) => {
            if (e.key.length === 1 && !/\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault();
          }}
          placeholder="Numbers only. Empty = “ask on WhatsApp”"
          className={input}
        />
      </label>
      <label className="block text-sm font-bold">Details
        <textarea name="details" rows={4} maxLength={2000} defaultValue={product?.details} placeholder="Brand, size, who it is for…" className={input} />
      </label>
      <PhotosField photos={photos} setPhotos={setPhotos} onUploaded={(u) => setFresh((f) => [...f, u])} />
      <label className="block text-sm font-bold">Photo description <span className="font-normal text-ink/60">(optional, for screen readers)</span>
        <input name="imageAlt" maxLength={200} defaultValue={product?.alt === product?.name ? "" : product?.alt} className={input} />
      </label>
      <label className="flex items-center gap-2 text-sm font-bold">
        <input type="checkbox" name="visible" defaultChecked={product?.visible ?? true} className="h-5 w-5" /> Show on the website
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{error}</p>}
      <div className="sticky bottom-0 -mx-4 flex gap-2 border-t border-forest/10 bg-white px-4 py-3 sm:-mx-6 sm:justify-end sm:px-6 [&>button]:flex-1 sm:[&>button]:flex-none">
        <button type="button" onClick={() => { if (fresh.length) void discardUploads(fresh); onDone(); }} className={`${btn} border-2 border-forest/20 text-ink`}>Cancel</button>
        <button disabled={pending} className={`${btn} bg-forest text-white hover:bg-forest-dark`}>{pending ? "Saving…" : "Save product"}</button>
      </div>
    </form>
  );
}

function CategoryForm({ category, onDone }: { category: CatalogCategory | null; onDone: () => void }) {
  const [imageData, setImageData] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("imageData", imageData);
        start(async () => {
          const r = await saveCategory(fd);
          if (r.ok) onDone();
          else setError(r.error);
        });
      }}
      className="space-y-4"
    >
      <input type="hidden" name="id" value={category?.id ?? ""} />
      <label className="block text-sm font-bold">Category name
        <input name="title" required maxLength={80} defaultValue={category?.title} className={input} />
      </label>
      <label className="block text-sm font-bold">Short description
        <textarea name="blurb" rows={3} maxLength={300} defaultValue={category?.blurb} className={input} />
      </label>
      <PhotoField current={category?.image ?? ""} onChange={setImageData} />
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{error}</p>}
      <div className="sticky bottom-0 -mx-4 flex gap-2 border-t border-forest/10 bg-white px-4 py-3 sm:-mx-6 sm:justify-end sm:px-6 [&>button]:flex-1 sm:[&>button]:flex-none">
        <button type="button" onClick={onDone} className={`${btn} border-2 border-forest/20 text-ink`}>Cancel</button>
        <button disabled={pending} className={`${btn} bg-forest text-white hover:bg-forest-dark`}>{pending ? "Saving…" : "Save category"}</button>
      </div>
    </form>
  );
}

function AdminForm({ admin, onDone }: { admin: AdminUser | null; onDone: () => void }) {
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const r = admin ? await resetAdminPassword(fd) : await addAdmin(fd);
          if (r.ok) onDone();
          else setError(r.error);
        });
      }}
      className="space-y-4"
    >
      {admin ? <input type="hidden" name="id" value={admin.id} /> : (
        <label className="block text-sm font-bold">Username
          <input name="username" required minLength={3} maxLength={60} autoComplete="off" className={input} />
        </label>
      )}
      <label className="block text-sm font-bold">{admin ? `New password for ${admin.username}` : "Password"}
        <input name="password" type="password" required minLength={8} autoComplete="new-password" className={input} />
        <span className="mt-1 block text-xs font-normal text-ink/60">At least 8 characters.</span>
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{error}</p>}
      <div className="sticky bottom-0 -mx-4 flex gap-2 border-t border-forest/10 bg-white px-4 py-3 sm:-mx-6 sm:justify-end sm:px-6 [&>button]:flex-1 sm:[&>button]:flex-none">
        <button type="button" onClick={onDone} className={`${btn} border-2 border-forest/20 text-ink`}>Cancel</button>
        <button disabled={pending} className={`${btn} bg-forest text-white hover:bg-forest-dark`}>{pending ? "Saving…" : admin ? "Change password" : "Add admin"}</button>
      </div>
    </form>
  );
}

function OwnPasswordForm({ onDone }: { onDone: () => void }) {
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [pending, start] = useTransition();
  if (done) {
    return (
      <div className="space-y-4 pb-4 text-center">
        <p className="rounded-xl bg-green-50 px-4 py-3 font-bold text-green-800">Password changed.</p>
        <button onClick={onDone} className={`${btn} w-full bg-forest text-white`}>Close</button>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const r = await changeOwnPassword(fd);
          if (r.ok) setDone(true);
          else setError(r.error);
        });
      }}
      className="space-y-4"
    >
      <label className="block text-sm font-bold">Current password
        <input name="current" type="password" required autoComplete="current-password" className={input} />
      </label>
      <label className="block text-sm font-bold">New password
        <input name="password" type="password" required minLength={8} autoComplete="new-password" className={input} />
      </label>
      <label className="block text-sm font-bold">Confirm new password
        <input name="confirm" type="password" required minLength={8} autoComplete="new-password" className={input} />
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{error}</p>}
      <div className="sticky bottom-0 -mx-4 flex gap-2 border-t border-forest/10 bg-white px-4 py-3 sm:-mx-6 sm:justify-end sm:px-6 [&>button]:flex-1 sm:[&>button]:flex-none">
        <button type="button" onClick={onDone} className={`${btn} border-2 border-forest/20 text-ink`}>Cancel</button>
        <button disabled={pending} className={`${btn} bg-forest text-white hover:bg-forest-dark`}>{pending ? "Saving…" : "Change password"}</button>
      </div>
    </form>
  );
}

type Section = "products" | "categories" | "admins";

const NAV: { id: Section; label: string; icon: React.ReactNode }[] = [
  { id: "products", label: "Products", icon: <path d="M21 8 12 3 3 8v8l9 5 9-5V8Zm-9 4L3 8m9 4 9-4m-9 4v9" /> },
  { id: "categories", label: "Categories", icon: <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" /> },
  { id: "admins", label: "Admins", icon: <path d="M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0ZM4 21a8 8 0 0 1 16 0" /> },
];

function Icon({ children, className = "h-5 w-5" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
  );
}

const th = "px-4 py-3 text-left text-xs font-extrabold tracking-wide text-ink/50 uppercase";
const card = "rounded-2xl bg-white shadow-sm ring-1 ring-forest/10";

function Thumb({ src, size = "h-14 w-14" }: { src: string; size?: string }) {
  /* eslint-disable @next/next/no-img-element */
  return src ? <img src={src} alt="" className={`${size} shrink-0 rounded-xl object-cover`} /> : (
    <span className={`${size} grid shrink-0 place-items-center rounded-xl bg-sand text-forest/40`}><Paw className="h-6 w-6" /></span>
  );
}

export function Dashboard({ categories, products, admins, me }: { categories: CatalogCategory[]; products: CatalogProduct[]; admins: AdminUser[]; me: string }) {
  const [section, setSection] = useState<Section>("products");
  const [navOpen, setNavOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editP, setEditP] = useState<CatalogProduct | null | undefined>(undefined);
  const [editC, setEditC] = useState<CatalogCategory | null | undefined>(undefined);
  const [editA, setEditA] = useState<AdminUser | null | undefined>(undefined);
  const [ownPw, setOwnPw] = useState(false);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [msg, setMsg] = useState("");
  const [, start] = useTransition();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  const shown = products.filter(
    (p) => (filter === "all" || String(p.categoryId) === filter) && (!query || p.name.toLowerCase().includes(query.toLowerCase())),
  );
  const countIn = (id: number) => products.filter((p) => p.categoryId === id).length;
  const stats = [
    { label: "Products", value: products.length, tone: "bg-leaf text-forest" },
    { label: "In stock", value: products.filter((p) => p.status === "available").length, tone: "bg-green-100 text-green-800" },
    { label: "Out of stock", value: products.filter((p) => p.status === "out_of_stock").length, tone: "bg-red-100 text-red-800" },
    { label: "Hidden", value: products.filter((p) => !p.visible).length, tone: "bg-sand text-ink/70" },
  ];

  function remove(kind: Section, id: number, name: string) {
    if (!confirm(`Delete “${name}”? This cannot be undone.`)) return;
    start(async () => {
      const r = kind === "products" ? await deleteProduct(id) : kind === "categories" ? await deleteCategory(id) : await deleteAdmin(id);
      setMsg(r.ok ? "" : r.error);
    });
  }

  const titles: Record<Section, { title: string; hint: string }> = {
    products: { title: "Products", hint: "What customers see on the shop page" },
    categories: { title: "Categories", hint: "Groups that organise your products" },
    admins: { title: "Admins", hint: "People who can sign in to this dashboard" },
  };
  const addLabel = { products: "Add product", categories: "Add category", admins: "Add admin" }[section];
  const onAdd = () => (section === "products" ? setEditP(null) : section === "categories" ? setEditC(null) : setEditA(null));

  const rowBtn = `${btn} !min-h-9 px-3`;
  const editBtn = `${rowBtn} bg-leaf text-forest hover:bg-forest hover:text-white`;
  const delBtn = `${rowBtn} bg-red-50 text-red-700 hover:bg-red-100`;

  const sidebar = (
    <div className="flex h-full flex-col bg-forest-dark text-white">
      <div className="flex items-center gap-3 px-5 py-5">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber text-forest-dark"><Paw className="h-6 w-6" /></span>
        <div className="leading-tight">
          <p className="font-display text-lg font-semibold">Little Paws</p>
          <p className="text-xs text-white/60">Admin dashboard</p>
        </div>
      </div>
      <nav aria-label="Dashboard" className="flex-1 space-y-1 px-3 py-2">
        {NAV.map((n) => (
          <button
            key={n.id}
            onClick={() => { setSection(n.id); setNavOpen(false); setMsg(""); }}
            aria-current={section === n.id ? "page" : undefined}
            className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-4 text-left font-bold transition ${section === n.id ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
          >
            <Icon>{n.icon}</Icon>
            {n.label}
            <span className="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs">{n.id === "products" ? products.length : n.id === "categories" ? categories.length : admins.length}</span>
          </button>
        ))}
      </nav>
      <div className="border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-3 rounded-xl px-4 font-bold text-white/70 hover:bg-white/10 hover:text-white">
          <Icon><path d="M14 4h6v6m0-6L10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icon>
          View website
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f4ee] text-ink">
      {/* Sidebar: fixed on large screens, slide-in drawer on small ones */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>
      {navOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button aria-label="Close menu" onClick={() => setNavOpen(false)} className="absolute inset-0 bg-black/50" />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] shadow-2xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-forest/10 bg-white/95 px-4 backdrop-blur sm:px-6">
          <button onClick={() => setNavOpen(true)} aria-label="Open menu" className="grid h-11 w-11 place-items-center rounded-xl text-forest hover:bg-sand lg:hidden">
            <Icon className="h-6 w-6"><path d="M4 7h16M4 12h16M4 17h16" /></Icon>
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-semibold text-forest sm:text-xl">{titles[section].title}</h1>
            <p className="hidden truncate text-xs text-ink/55 sm:block">{titles[section].hint}</p>
          </div>

          <div ref={menuRef} className="relative">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex min-h-11 items-center gap-2 rounded-full py-1 pr-2 pl-1 hover:bg-sand sm:pr-3"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-forest font-bold text-white">{me[0]?.toUpperCase()}</span>
              <span className="hidden max-w-40 truncate text-sm font-bold sm:block">{me}</span>
              <Icon className="h-4 w-4 text-ink/50"><path d="m6 9 6 6 6-6" /></Icon>
            </button>
            {menuOpen && (
              <div role="menu" className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-forest/10">
                <div className="border-b border-forest/10 px-4 py-3">
                  <p className="text-xs text-ink/50">Signed in as</p>
                  <p className="truncate font-bold text-forest">{me}</p>
                </div>
                <button role="menuitem" onClick={() => { setMenuOpen(false); setOwnPw(true); }} className="flex min-h-12 w-full items-center gap-3 px-4 text-left font-bold hover:bg-sand">
                  <Icon><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5v-9Z" /></Icon> Change password
                </button>
                <form action={logoutAction}>
                  <button role="menuitem" className="flex min-h-12 w-full items-center gap-3 px-4 text-left font-bold text-red-700 hover:bg-red-50">
                    <Icon><path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" /></Icon> Log out
                  </button>
                </form>
              </div>
            )}
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
          {section === "products" && (
            <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
              {stats.map((x) => (
                <div key={x.label} className={`rounded-2xl px-4 py-3 ${x.tone}`}>
                  <p className="text-2xl font-extrabold">{x.value}</p>
                  <p className="text-sm font-bold opacity-80">{x.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            {section === "products" && (
              <>
                <div className="relative flex-1">
                  <Icon className="pointer-events-none absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 text-ink/40"><path d="m21 21-4.3-4.3M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" /></Icon>
                  <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products…" aria-label="Search products" className="min-h-11 w-full rounded-xl border border-forest/15 bg-white py-2 pr-3 pl-10 text-base" />
                </div>
                <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by category" className="min-h-11 rounded-xl border border-forest/15 bg-white px-3 text-base sm:w-56">
                  <option value="all">All categories</option>
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
              </>
            )}
            <button onClick={onAdd} className={`${btn} gap-2 bg-amber text-ink hover:bg-[#e69a22] sm:ml-auto`}>
              <span className="text-lg leading-none">+</span> {addLabel}
            </button>
          </div>
          {msg && <p role="alert" className="mb-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{msg}</p>}

          {section === "products" && (
            <>
              {/* Desktop table */}
              <div className={`${card} hidden overflow-hidden md:block`}>
                <table className="w-full">
                  <thead className="border-b border-forest/10 bg-sand/50">
                    <tr><th className={th}>Product</th><th className={th}>Category</th><th className={th}>Status</th><th className={th}>Price</th><th className={`${th} text-right`}>Actions</th></tr>
                  </thead>
                  <tbody className="divide-y divide-forest/10">
                    {shown.map((p) => (
                      <tr key={p.id} className="hover:bg-sand/30">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <Thumb src={p.image} />
                            <div className="min-w-0">
                              <p className="font-bold text-forest">{p.name}</p>
                              <p className="text-xs text-ink/55">{p.images.length} photo{p.images.length === 1 ? "" : "s"}{!p.visible && " · Hidden"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-sm">{p.category}</td>
                        <td className="px-4 py-3"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${statusColor[p.status]}`}>{statusLabel(p.status)}</span></td>
                        <td className="px-4 py-3 text-sm font-bold">{p.price !== null ? `₹${p.price.toLocaleString("en-IN")}` : <span className="font-normal text-ink/40">—</span>}</td>
                        <td className="px-4 py-3"><div className="flex justify-end gap-2"><button onClick={() => setEditP(p)} className={editBtn}>Edit</button><button onClick={() => remove("products", p.id, p.name)} className={delBtn}>Delete</button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Mobile cards */}
              <ul className="space-y-3 md:hidden">
                {shown.map((p) => (
                  <li key={p.id} className={`${card} p-3`}>
                    <div className="flex gap-3">
                      <Thumb src={p.image} size="h-20 w-20" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-forest">{p.name}</p>
                        <p className="text-sm text-ink/60">{p.category}</p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${statusColor[p.status]}`}>{statusLabel(p.status)}</span>
                          {!p.visible && <span className="rounded-full bg-ink/10 px-2 py-0.5 text-xs font-bold">Hidden</span>}
                          <span className="text-sm font-extrabold">{p.price !== null && `₹${p.price.toLocaleString("en-IN")}`}</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button onClick={() => setEditP(p)} className={editBtn}>Edit</button>
                      <button onClick={() => remove("products", p.id, p.name)} className={delBtn}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
              {!shown.length && <p className={`${card} p-8 text-center text-ink/60`}>No products match. Try another search or tap “Add product”.</p>}
            </>
          )}

          {section === "categories" && (
            <>
              <div className={`${card} hidden overflow-hidden md:block`}>
                <table className="w-full">
                  <thead className="border-b border-forest/10 bg-sand/50"><tr><th className={th}>Category</th><th className={th}>Description</th><th className={th}>Products</th><th className={`${th} text-right`}>Actions</th></tr></thead>
                  <tbody className="divide-y divide-forest/10">
                    {categories.map((c) => (
                      <tr key={c.id} className="hover:bg-sand/30">
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><Thumb src={c.image} /><p className="font-bold text-forest">{c.title}</p></div></td>
                        <td className="max-w-sm px-4 py-3 text-sm text-ink/70">{c.blurb || <span className="text-ink/40">—</span>}</td>
                        <td className="px-4 py-3 text-sm font-bold">{countIn(c.id)}</td>
                        <td className="px-4 py-3"><div className="flex justify-end gap-2"><button onClick={() => setEditC(c)} className={editBtn}>Edit</button><button onClick={() => remove("categories", c.id, c.title)} className={delBtn}>Delete</button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="space-y-3 md:hidden">
                {categories.map((c) => (
                  <li key={c.id} className={`${card} p-3`}>
                    <div className="flex gap-3">
                      <Thumb src={c.image} size="h-20 w-20" />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-forest">{c.title}</p>
                        <p className="line-clamp-2 text-sm text-ink/60">{c.blurb}</p>
                        <p className="mt-1 text-xs font-bold text-ink/50">{countIn(c.id)} products</p>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button onClick={() => setEditC(c)} className={editBtn}>Edit</button>
                      <button onClick={() => remove("categories", c.id, c.title)} className={delBtn}>Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}

          {section === "admins" && (
            <>
              <div className={`${card} hidden overflow-hidden md:block`}>
                <table className="w-full">
                  <thead className="border-b border-forest/10 bg-sand/50"><tr><th className={th}>Admin</th><th className={th}>Added</th><th className={`${th} text-right`}>Actions</th></tr></thead>
                  <tbody className="divide-y divide-forest/10">
                    {admins.map((a) => (
                      <tr key={a.id} className="hover:bg-sand/30">
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-forest font-bold text-white">{a.username[0]?.toUpperCase()}</span><p className="font-bold text-forest">{a.username}{a.username === me && <span className="ml-2 rounded-full bg-amber/30 px-2 py-0.5 text-xs">You</span>}</p></div></td>
                        <td className="px-4 py-3 text-sm text-ink/70">{a.createdAt.slice(0, 10)}</td>
                        <td className="px-4 py-3"><div className="flex justify-end gap-2"><button onClick={() => setEditA(a)} className={editBtn}>New password</button>{a.username !== me && <button onClick={() => remove("admins", a.id, a.username)} className={delBtn}>Delete</button>}</div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="space-y-3 md:hidden">
                {admins.map((a) => (
                  <li key={a.id} className={`${card} p-3`}>
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest text-lg font-bold text-white">{a.username[0]?.toUpperCase()}</span>
                      <div className="min-w-0">
                        <p className="truncate font-bold text-forest">{a.username}{a.username === me && <span className="ml-2 rounded-full bg-amber/30 px-2 py-0.5 text-xs">You</span>}</p>
                        <p className="text-xs text-ink/55">Added {a.createdAt.slice(0, 10)}</p>
                      </div>
                    </div>
                    <div className={`mt-3 grid gap-2 ${a.username === me ? "grid-cols-1" : "grid-cols-2"}`}>
                      <button onClick={() => setEditA(a)} className={editBtn}>New password</button>
                      {a.username !== me && <button onClick={() => remove("admins", a.id, a.username)} className={delBtn}>Delete</button>}
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </main>
      </div>

      {editP !== undefined && (
        <Modal title={editP ? "Edit product" : "Add product"} onClose={() => setEditP(undefined)}>
          <ProductForm key={editP?.id ?? "new"} product={editP} categories={categories} onDone={() => setEditP(undefined)} />
        </Modal>
      )}
      {editA !== undefined && (
        <Modal title={editA ? "Change password" : "Add admin"} onClose={() => setEditA(undefined)}>
          <AdminForm key={editA?.id ?? "new"} admin={editA} onDone={() => setEditA(undefined)} />
        </Modal>
      )}
      {editC !== undefined && (
        <Modal title={editC ? "Edit category" : "Add category"} onClose={() => setEditC(undefined)}>
          <CategoryForm key={editC?.id ?? "new"} category={editC} onDone={() => setEditC(undefined)} />
        </Modal>
      )}
      {ownPw && (
        <Modal title="Change my password" onClose={() => setOwnPw(false)}>
          <OwnPasswordForm onDone={() => setOwnPw(false)} />
        </Modal>
      )}
    </div>
  );
}

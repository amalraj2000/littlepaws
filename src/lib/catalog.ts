import { cacheTag } from "next/cache";
import { db, ensureDb } from "@/lib/db";
import type { Status } from "@/lib/status";

export type CatalogCategory = { id: number; slug: string; title: string; blurb: string; image: string; alt: string };
export type CatalogProduct = {
  id: number;
  name: string;
  categoryId: number;
  category: string;
  details: string;
  status: Status;
  price: number | null;
  image: string;
  images: string[];
  alt: string;
  visible: boolean;
};

async function load(onlyVisible: boolean) {
  await ensureDb();
  const c = db();
  const cats = await c.execute("SELECT id, slug, title, blurb, image_url, image_alt FROM categories ORDER BY sort_order, id");
  const categories: CatalogCategory[] = cats.rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    blurb: String(r.blurb),
    image: String(r.image_url),
    alt: String(r.image_alt),
  }));
  const byId = new Map(categories.map((x) => [x.id, x]));
  const prods = await c.execute(
    `SELECT id, name, category_id, details, status, price, image_url, images, image_alt, visible FROM products
     ${onlyVisible ? "WHERE visible = 1" : ""} ORDER BY sort_order, id`,
  );
  const products: CatalogProduct[] = prods.rows.map((r) => {
    const cat = byId.get(Number(r.category_id));
    let images: string[] = [];
    try {
      const parsed = JSON.parse(String(r.images));
      if (Array.isArray(parsed)) images = parsed.filter((u): u is string => typeof u === "string" && u !== "");
    } catch {}
    if (!images.length && cat?.image) images = [cat.image];
    return {
      id: Number(r.id),
      name: String(r.name),
      categoryId: Number(r.category_id),
      category: cat?.title ?? "",
      details: String(r.details),
      status: String(r.status) as Status,
      price: r.price === null ? null : Number(r.price),
      image: images[0] ?? "",
      images,
      alt: String(r.image_alt) || String(r.name),
      visible: Number(r.visible) === 1,
    };
  });
  return { categories, products };
}

/** Public catalog for the home page. Cached until an admin changes something. */
export async function getCatalog() {
  "use cache";
  cacheTag("catalog");
  return load(true);
}

/** Uncached catalog, including hidden products, for the admin dashboard. */
export async function getAdminCatalog() {
  return load(false);
}

export type AdminUser = { id: number; username: string; createdAt: string };

export async function getAdmins(): Promise<AdminUser[]> {
  await ensureDb();
  const res = await db().execute("SELECT id, username, created_at FROM admins ORDER BY id");
  return res.rows.map((r) => ({ id: Number(r.id), username: String(r.username), createdAt: String(r.created_at) }));
}

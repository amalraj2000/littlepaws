"use server";
import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { checkCredentials, createSession, currentAdmin, destroySession, isAdmin, normalizeUsername } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { missingEnv } from "@/lib/env";
import { db, ensureDb } from "@/lib/db";
import { STATUSES } from "@/lib/status";

type Result = { ok: true } | { ok: false; error: string };
const fail = (error: string): Result => ({ ok: false, error });

export async function loginAction(_prev: { error?: string } | undefined, formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const missing = missingEnv();
  if (missing.length) return { error: `Server setup incomplete. Add these settings on your hosting platform and redeploy: ${missing.join(", ")}.` };
  let who: string | null;
  try {
    who = await checkCredentials(username, password);
  } catch {
    return { error: "Could not reach the database. Check TURSO_DATABASE_URL and TURSO_AUTH_TOKEN, then try again." };
  }
  if (!who) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Wrong username or password." };
  }
  await createSession(who);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

const IMAGE_RE = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/;
const MAX_IMAGE_CHARS = 1_400_000;

/** Stores an uploaded photo and returns its URL, or null if none was supplied. */
async function storeImage(dataUrl: string): Promise<string | null | "invalid"> {
  if (!dataUrl) return null;
  const m = IMAGE_RE.exec(dataUrl);
  if (!m || dataUrl.length > MAX_IMAGE_CHARS) return "invalid";
  const id = randomUUID();
  await db().execute({ sql: "INSERT INTO images (id, mime, data) VALUES (?,?,?)", args: [id, m[1], m[2]] });
  return `/api/img/${id}`;
}

async function dropUpload(url: string | undefined | null) {
  const m = /^\/api\/img\/([0-9a-f-]{36})$/.exec(url ?? "");
  if (m) await db().execute({ sql: "DELETE FROM images WHERE id = ?", args: [m[1]] });
}

const text = (fd: FormData, k: string, max: number) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function uploadImage(dataUrl: string): Promise<{ ok: true; url: string } | { ok: false; error: string }> {
  if (!(await isAdmin())) return { ok: false, error: "Please log in again." };
  await ensureDb();
  const url = await storeImage(dataUrl);
  if (!url || url === "invalid") return { ok: false, error: "That photo could not be used. Use a JPG, PNG or WebP." };
  return { ok: true, url };
}

/** Removes photos uploaded in a form that was then cancelled (never saved onto a product). */
export async function discardUploads(urls: string[]) {
  if (!(await isAdmin())) return;
  await ensureDb();
  for (const u of urls.slice(0, 20)) {
    const m = /^\/api\/img\/([0-9a-f-]{36})$/.exec(u);
    if (!m) continue;
    const used = await db().execute({ sql: "SELECT 1 FROM products WHERE images LIKE ? UNION SELECT 1 FROM categories WHERE image_url = ?", args: [`%${m[1]}%`, u] });
    if (!used.rows.length) await dropUpload(u);
  }
}

const parseList = (raw: string): string[] => {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
};

export async function saveProduct(formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const id = Number(formData.get("id")) || 0;
  const name = text(formData, "name", 120);
  const categoryId = Number(formData.get("categoryId"));
  const details = text(formData, "details", 5000);
  const status = text(formData, "status", 20);
  const priceRaw = text(formData, "price", 10);
  const visible = formData.get("visible") === "on" ? 1 : 0;
  const images = parseList(String(formData.get("images") ?? "[]"));

  if (!name) return fail("Product name is required.");
  if (!STATUSES.some((s) => s.value === status)) return fail("Choose a valid status.");
  if (images.length > 8) return fail("You can add up to 8 photos.");
  let price: number | null = null;
  if (priceRaw) {
    if (!/^\d{1,8}$/.test(priceRaw)) return fail("Price must be a whole number in rupees.");
    price = Number(priceRaw);
  }
  const cat = await db().execute({ sql: "SELECT 1 FROM categories WHERE id = ?", args: [categoryId] });
  if (!cat.rows.length) return fail("Choose a category.");

  let prevImages: string[] = [];
  if (id) {
    const prev = await db().execute({ sql: "SELECT images FROM products WHERE id = ?", args: [id] });
    if (!prev.rows.length) return fail("Product not found.");
    prevImages = parseList(String(prev.rows[0].images));
  }
  // Every photo must be one this product already had, or a fresh upload from this dashboard.
  for (const u of images) {
    if (prevImages.includes(u)) continue;
    const m = /^\/api\/img\/([0-9a-f-]{36})$/.exec(u);
    const ok = m && (await db().execute({ sql: "SELECT 1 FROM images WHERE id = ?", args: [m[1]] })).rows.length > 0;
    if (!ok) return fail("One of the photos is invalid. Please add it again.");
  }
  const alt = text(formData, "imageAlt", 200);
  const cover = images[0] ?? "";
  const json = JSON.stringify(images);

  if (id) {
    await db().execute({
      sql: "UPDATE products SET name=?, category_id=?, details=?, status=?, price=?, image_url=?, images=?, image_alt=?, visible=? WHERE id=?",
      args: [name, categoryId, details, status, price, cover, json, alt, visible, id],
    });
    for (const u of prevImages) if (!images.includes(u)) await dropUpload(u);
  } else {
    const max = await db().execute("SELECT COALESCE(MAX(sort_order), 0) + 1 AS n FROM products");
    await db().execute({
      sql: "INSERT INTO products (name, category_id, details, status, price, image_url, images, image_alt, visible, sort_order) VALUES (?,?,?,?,?,?,?,?,?,?)",
      args: [name, categoryId, details, status, price, cover, json, alt, visible, Number(max.rows[0].n)],
    });
  }
  updateTag("catalog");
  return { ok: true };
}

export async function deleteProduct(id: number): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const prev = await db().execute({ sql: "SELECT images FROM products WHERE id = ?", args: [id] });
  await db().execute({ sql: "DELETE FROM products WHERE id = ?", args: [id] });
  for (const u of parseList(prev.rows[0] ? String(prev.rows[0].images) : "[]")) await dropUpload(u);
  updateTag("catalog");
  return { ok: true };
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "category";

export async function saveCategory(formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const id = Number(formData.get("id")) || 0;
  const title = text(formData, "title", 80);
  const blurb = text(formData, "blurb", 300);
  if (!title) return fail("Category name is required.");
  const uploaded = await storeImage(String(formData.get("imageData") ?? ""));
  if (uploaded === "invalid") return fail("That photo could not be used. Use a JPG, PNG or WebP under about 1 MB.");

  if (id) {
    const prev = await db().execute({ sql: "SELECT image_url FROM categories WHERE id = ?", args: [id] });
    if (!prev.rows.length) return fail("Category not found.");
    await db().execute({
      sql: "UPDATE categories SET title=?, blurb=?, image_url=?, image_alt=? WHERE id=?",
      args: [title, blurb, uploaded ?? String(prev.rows[0].image_url), title, id],
    });
    if (uploaded) await dropUpload(String(prev.rows[0].image_url));
  } else {
    let slug = slugify(title);
    const clash = await db().execute({ sql: "SELECT 1 FROM categories WHERE slug = ?", args: [slug] });
    if (clash.rows.length) slug = `${slug}-${Date.now().toString(36)}`;
    const max = await db().execute("SELECT COALESCE(MAX(sort_order), 0) + 1 AS n FROM categories");
    await db().execute({
      sql: "INSERT INTO categories (slug, title, blurb, image_url, image_alt, sort_order) VALUES (?,?,?,?,?,?)",
      args: [slug, title, blurb, uploaded ?? "", title, Number(max.rows[0].n)],
    });
  }
  updateTag("catalog");
  return { ok: true };
}

export async function deleteCategory(id: number): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const used = await db().execute({ sql: "SELECT COUNT(*) AS n FROM products WHERE category_id = ?", args: [id] });
  if (Number(used.rows[0].n) > 0) return fail("Move or delete this category's products first.");
  const prev = await db().execute({ sql: "SELECT image_url FROM categories WHERE id = ?", args: [id] });
  await db().execute({ sql: "DELETE FROM categories WHERE id = ?", args: [id] });
  await dropUpload(prev.rows[0] ? String(prev.rows[0].image_url) : null);
  updateTag("catalog");
  return { ok: true };
}

export async function addAdmin(formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const username = normalizeUsername(String(formData.get("username") ?? ""));
  const password = String(formData.get("password") ?? "");
  if (!/^[a-z0-9._@+-]{3,60}$/.test(username)) return fail("Username: 3-60 letters, numbers or . _ - @ + only.");
  if (password.length < 8) return fail("Password must be at least 8 characters.");
  const clash = await db().execute({ sql: "SELECT 1 FROM admins WHERE username = ?", args: [username] });
  if (clash.rows.length) return fail("That username is already taken.");
  await db().execute({ sql: "INSERT INTO admins (username, password_hash) VALUES (?,?)", args: [username, hashPassword(password)] });
  updateTag("catalog");
  return { ok: true };
}

export async function resetAdminPassword(formData: FormData): Promise<Result> {
  if (!(await isAdmin())) return fail("Please log in again.");
  await ensureDb();
  const id = Number(formData.get("id"));
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) return fail("Password must be at least 8 characters.");
  const res = await db().execute({ sql: "UPDATE admins SET password_hash = ? WHERE id = ?", args: [hashPassword(password), id] });
  if (!res.rowsAffected) return fail("Admin not found.");
  updateTag("catalog");
  return { ok: true };
}

export async function deleteAdmin(id: number): Promise<Result> {
  const me = await currentAdmin();
  if (!me) return fail("Please log in again.");
  await ensureDb();
  const row = await db().execute({ sql: "SELECT username FROM admins WHERE id = ?", args: [id] });
  if (!row.rows.length) return fail("Admin not found.");
  if (String(row.rows[0].username) === me) return fail("You can't delete your own account.");
  await db().execute({ sql: "DELETE FROM admins WHERE id = ?", args: [id] });
  updateTag("catalog");
  return { ok: true };
}

export async function changeOwnPassword(formData: FormData): Promise<Result> {
  const me = await currentAdmin();
  if (!me) return fail("Please log in again.");
  await ensureDb();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (next.length < 8) return fail("New password must be at least 8 characters.");
  if (next !== confirm) return fail("The two new passwords don't match.");
  if (!(await checkCredentials(me, current))) return fail("Your current password is wrong.");
  await db().execute({ sql: "UPDATE admins SET password_hash = ? WHERE username = ?", args: [hashPassword(next), me] });
  return { ok: true };
}

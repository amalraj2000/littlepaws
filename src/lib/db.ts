import { createClient, type Client } from "@libsql/client/web";
import { CATEGORIES, PRODUCTS, img } from "@/lib/data";
import { hashPassword } from "@/lib/password";

let client: Client | undefined;

export function db(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL;
    if (!url) throw new Error("TURSO_DATABASE_URL is not set");
    client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  }
  return client;
}

const toUrl = (image: string) => (image.startsWith("/") ? image : img(image, 800));

async function init() {
  const c = db();
  await c.batch(
    [
      `CREATE TABLE IF NOT EXISTS categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        blurb TEXT NOT NULL DEFAULT '',
        image_url TEXT NOT NULL DEFAULT '',
        image_alt TEXT NOT NULL DEFAULT '',
        sort_order INTEGER NOT NULL DEFAULT 0
      )`,
      `CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        category_id INTEGER NOT NULL REFERENCES categories(id),
        details TEXT NOT NULL DEFAULT '',
        status TEXT NOT NULL DEFAULT 'enquire',
        price INTEGER,
        image_url TEXT NOT NULL DEFAULT '',
        image_alt TEXT NOT NULL DEFAULT '',
        visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
      `CREATE TABLE IF NOT EXISTS images (
        id TEXT PRIMARY KEY,
        mime TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )`,
    ],
    "write",
  );

  // Multiple photos per product: JSON array of URLs (first one is the cover).
  const cols = await c.execute("PRAGMA table_info(products)");
  if (!cols.rows.some((r) => String(r.name) === "images")) {
    await c.execute("ALTER TABLE products ADD COLUMN images TEXT NOT NULL DEFAULT '[]'");
  }
  await c.execute("UPDATE products SET images = json_array(image_url) WHERE images = '[]' AND image_url != ''");

  // First admin comes from ADMIN_USERNAME / ADMIN_PASSWORD; more can be added in the dashboard.
  const admins = Number((await c.execute("SELECT COUNT(*) AS n FROM admins")).rows[0].n);
  const u = process.env.ADMIN_USERNAME;
  const p = process.env.ADMIN_PASSWORD;
  if (admins === 0 && u && p) {
    await c.execute({ sql: "INSERT INTO admins (username, password_hash) VALUES (?,?)", args: [u.toLowerCase(), hashPassword(p)] });
  }

  const count = Number((await c.execute("SELECT COUNT(*) AS n FROM categories")).rows[0].n);
  if (count > 0) return;

  // First run: seed with the product types from the original brief.
  const stmts = CATEGORIES.map((cat, i) => ({
    sql: "INSERT INTO categories (id, slug, title, blurb, image_url, image_alt, sort_order) VALUES (?,?,?,?,?,?,?)",
    args: [i + 1, cat.id, cat.title, cat.blurb, toUrl(cat.image), cat.alt, i],
  }));
  PRODUCTS.forEach((p, i) => {
    const catIndex = CATEGORIES.findIndex((cat) => cat.id === p.categoryId);
    stmts.push({
      sql: "INSERT INTO products (name, category_id, details, status, image_url, images, image_alt, sort_order) VALUES (?,?,?,?,?,?,?,?)",
      args: [p.name, catIndex + 1, "", "enquire", toUrl(p.image), JSON.stringify([toUrl(p.image)]), p.alt, i],
    });
  });
  await c.batch(stmts, "write");
}

let ready: Promise<void> | undefined;
export function ensureDb(): Promise<void> {
  ready ??= init().catch((e) => {
    ready = undefined;
    throw e;
  });
  return ready;
}

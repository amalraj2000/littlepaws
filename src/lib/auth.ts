import { cookies } from "next/headers";
import { connection } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db, ensureDb } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

const COOKIE = "lp_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("SESSION_SECRET must be set (16+ characters)");
  return s;
}

const sign = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");

export const normalizeUsername = (u: string) => u.trim().toLowerCase();

/** Returns the admin's username if the credentials are right. */
export async function checkCredentials(username: string, password: string) {
  await ensureDb();
  const name = normalizeUsername(username);
  const res = await db().execute({ sql: "SELECT password_hash FROM admins WHERE username = ?", args: [name] });
  const stored = res.rows[0] ? String(res.rows[0].password_hash) : undefined;
  // Always runs a hash comparison so timing doesn't reveal whether the user exists.
  return verifyPassword(password, stored) ? name : null;
}

export async function createSession(username: string) {
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + MAX_AGE * 1000 })).toString("base64url");
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

/** The logged-in admin's username, or null. Also fails if that admin was deleted. */
export async function currentAdmin(): Promise<string | null> {
  await connection(); // request-time only; keeps Date.now() out of prerendering
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const { u, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof u !== "string" || typeof exp !== "number" || exp <= Date.now()) return null;
    await ensureDb();
    const res = await db().execute({ sql: "SELECT 1 FROM admins WHERE username = ?", args: [u] });
    return res.rows.length ? u : null;
  } catch {
    return null;
  }
}

export async function isAdmin() {
  return (await currentAdmin()) !== null;
}

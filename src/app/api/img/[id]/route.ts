import { db, ensureDb } from "@/lib/db";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) return new Response("Not found", { status: 404 });
  await ensureDb();
  const res = await db().execute({ sql: "SELECT mime, data FROM images WHERE id = ?", args: [id] });
  const row = res.rows[0];
  if (!row) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(String(row.data), "base64"), {
    headers: {
      "Content-Type": String(row.mime),
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

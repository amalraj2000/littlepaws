import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { getAdminCatalog, getAdmins } from "@/lib/catalog";
import { Dashboard } from "./Dashboard";

export const metadata: Metadata = { title: "Admin | Little Paws", robots: { index: false, follow: false } };

async function AdminContent() {
  const me = await currentAdmin();
  if (!me) redirect("/admin/login");
  const [{ categories, products }, admins] = await Promise.all([getAdminCatalog(), getAdmins()]);
  return <Dashboard categories={categories} products={products} admins={admins} me={me} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-8 text-ink/60">Loading…</p>}>
      <AdminContent />
    </Suspense>
  );
}

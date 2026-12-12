import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import { getAdminCatalog, getAdmins } from "@/lib/catalog";
import { Dashboard } from "./Dashboard";
import { missingEnv } from "@/lib/env";

function Problem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen place-items-center bg-cream px-4">
      <div className="max-w-md rounded-3xl bg-white p-8 shadow-lg ring-1 ring-forest/5">
        <h1 className="text-2xl font-semibold text-forest">{title}</h1>
        <div className="mt-3 space-y-2 text-ink/80">{children}</div>
        <a href="/admin" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-forest px-6 font-bold text-white">Try again</a>
      </div>
    </main>
  );
}

export const metadata: Metadata = { title: "Admin | Little Paws", robots: { index: false, follow: false } };

async function AdminContent() {
  const missing = missingEnv();
  if (missing.length) {
    return (
      <Problem title="Server setup incomplete">
        <p>These settings are missing on this server. Add them in your hosting dashboard (environment variables), then redeploy:</p>
        <ul className="list-disc pl-5 font-mono text-sm">{missing.map((m) => <li key={m}>{m}</li>)}</ul>
      </Problem>
    );
  }
  let me: string | null;
  let data;
  try {
    me = await currentAdmin();
    if (!me) redirect("/admin/login");
    data = await Promise.all([getAdminCatalog(), getAdmins()]);
  } catch (e) {
    if (e instanceof Error && e.message === "NEXT_REDIRECT") throw e;
    if (typeof e === "object" && e && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_REDIRECT")) throw e;
    return (
      <Problem title="Can't reach the database">
        <p>The dashboard couldn&apos;t load its data. Check that TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are correct on this server, then try again.</p>
      </Problem>
    );
  }
  const [{ categories, products }, admins] = data;
  return <Dashboard categories={categories} products={products} admins={admins} me={me!} />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-8 text-ink/60">Loading…</p>}>
      <AdminContent />
    </Suspense>
  );
}

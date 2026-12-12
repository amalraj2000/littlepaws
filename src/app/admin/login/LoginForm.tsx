"use client";
import { useActionState } from "react";
import { loginAction } from "../actions";
import { Paw } from "@/components/Icons";

const input = "mt-1 w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-base text-ink focus:border-forest";

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, undefined);
  return (
    <form action={action} className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-lg ring-1 ring-forest/5">
      <div className="mb-6 flex items-center gap-3 text-forest">
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest text-amber"><Paw /></span>
        <div>
          <h1 className="text-2xl font-semibold">Admin login</h1>
          <p className="text-sm text-ink/60">Little Paws Pet Shop</p>
        </div>
      </div>
      <label className="block text-sm font-bold">Username
        <input name="username" required autoComplete="username" className={input} />
      </label>
      <label className="mt-4 block text-sm font-bold">Password
        <input name="password" type="password" required autoComplete="current-password" className={input} />
      </label>
      {state?.error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-2 text-sm font-bold text-red-700">{state.error}</p>}
      <button disabled={pending} className="mt-6 min-h-11 w-full rounded-full bg-forest px-6 py-2.5 font-bold text-white transition hover:bg-forest-dark disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

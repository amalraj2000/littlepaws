"use client";
import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { ML } from "@/lib/ml";

type Lang = "en" | "ml";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; tr: (s: string) => string }>({
  lang: "en",
  setLang: () => {},
  tr: (s) => s,
});

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = (): Lang => (localStorage.getItem("lang") === "ml" ? "ml" : "en");
const getServerSnapshot = (): Lang => "en";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem("lang", l);
    listeners.forEach((cb) => cb());
  }, []);

  const tr = useCallback((s: string) => (lang === "ml" ? ML[s.replace(/\s+/g, " ").trim()] ?? s : s), [lang]);

  return <Ctx.Provider value={{ lang, setLang, tr }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

/** Translates a plain-string child. Usable from server components. */
export function T({ children }: { children: string }) {
  const { tr } = useLang();
  return <>{tr(children)}</>;
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  const next = lang === "en" ? "ml" : "en";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={lang === "en" ? "മലയാളത്തിലേക്ക് മാറ്റുക (Switch to Malayalam)" : "Switch to English"}
      className="min-h-11 rounded-full border-2 border-forest px-2.5 text-xs font-extrabold sm:px-3 sm:text-sm whitespace-nowrap text-forest transition hover:bg-forest hover:text-white"
    >
      {lang === "en" ? "മലയാളം" : "EN"}
    </button>
  );
}

import type { ReactNode } from "react";

const styles = {
  primary: "bg-forest text-white hover:bg-forest-dark",
  whatsapp: "bg-[#128C4A] text-white hover:bg-[#0d6e3a]",
  accent: "bg-amber text-ink hover:bg-[#e69a22]",
  outline: "border-2 border-forest text-forest hover:bg-forest hover:text-white",
  light: "bg-white text-forest hover:bg-leaf",
};

export function ButtonLink({
  href, variant = "primary", children, external, className = "",
}: {
  href: string; variant?: keyof typeof styles; children: ReactNode; external?: boolean; className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-center font-bold shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

import { T } from "./LangProvider";

export function SectionHeading({ eyebrow, title, children, id }: { eyebrow: string; title: string; children?: string; id?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-extrabold tracking-widest text-amber-dark uppercase"><T>{eyebrow}</T></p>
      <h2 id={id} className="mt-2 text-3xl font-semibold text-forest sm:text-4xl"><T>{title}</T></h2>
      {children && <p className="mt-3 text-ink/75"><T>{children}</T></p>}
    </div>
  );
}

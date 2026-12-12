export function SectionHeading({ eyebrow, title, children, id }: { eyebrow: string; title: string; children?: React.ReactNode; id?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-extrabold tracking-widest text-amber-dark uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-3xl font-semibold text-forest sm:text-4xl">{title}</h2>
      {children && <p className="mt-3 text-ink/75">{children}</p>}
    </div>
  );
}

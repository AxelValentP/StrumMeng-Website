/** Shared layout for long text pages (Privacy, Support). */
export function DocPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="planks border-b-[3px] border-ink">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-20">
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-amber">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
          {intro && <div className="mt-5 text-lg leading-relaxed text-cream/85">{intro}</div>}
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="bubble p-6 sm:p-10">{children}</div>
      </div>
    </>
  );
}

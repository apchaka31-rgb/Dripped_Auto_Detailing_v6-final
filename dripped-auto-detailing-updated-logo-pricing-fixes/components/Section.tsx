export function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-16 md:py-24 ${className}`}>
      <div className="mb-9 max-w-4xl">
        {eyebrow ? <p className="mb-3 text-sm font-black uppercase tracking-[.26em] text-sky-400">{eyebrow}</p> : null}
        <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">{title}</h2>
        {subtitle ? <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300 md:text-lg">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}

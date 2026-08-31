export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-[var(--ink)] text-[var(--paper)]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 pt-16 pb-20 md:pt-20 md:pb-28">
        <p className="eyebrow text-[var(--gold)] mb-5">{eyebrow}</p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-[var(--paper)]/70 text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

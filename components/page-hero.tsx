export function PageHero({
  eyebrow,
  title,
  description
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pb-16 pt-36 md:pb-24 md:pt-44">
      <div className="absolute inset-0 subtle-grid opacity-35" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gold-line" aria-hidden="true" />
      <div className="container-premium relative">
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.3em] text-champagne">{eyebrow}</p> : null}
        <h1 className="mt-5 max-w-4xl font-serif-display text-5xl font-semibold tracking-normal text-white text-balance md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/68">{description}</p>
      </div>
    </section>
  );
}

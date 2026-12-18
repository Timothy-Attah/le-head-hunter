export function PageHero({ kicker, title, lede }: { kicker: string; title: string; lede: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="blueprint pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 pt-32 pb-16 md:px-6 md:pt-40 md:pb-24">
        <p className="rise text-xs font-medium uppercase tracking-widest text-accent">{kicker}</p>
        <h1 className="rise delay-1 mt-4 max-w-4xl font-display text-title">{title}</h1>
        <p className="rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-muted-inv">{lede}</p>
      </div>
    </section>
  );
}

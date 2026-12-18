import { copy, type Lang } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { LocaleLink } from "@/components/site/locale-link";

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang].home;
  const nav = copy[lang].nav;

  return (
    <>
      <section className="relative flex min-h-svh items-end overflow-hidden bg-ink text-paper">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/media/heavy.jpg"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-ink/70" />
        <div className="blueprint pointer-events-none absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-12 md:px-6 md:pb-16">
          <p className="rise text-xs font-medium uppercase tracking-widest text-accent">{t.kicker}</p>
          <h1 className="rise delay-1 mt-4 max-w-5xl font-display text-hero">
            {t.titleLead} <em className="text-accent italic">{t.titleEm}</em> {t.titleTrail}
          </h1>
          <p className="rise delay-2 mt-6 max-w-xl text-lg leading-relaxed text-muted-inv">{t.lede}</p>
          <div className="rise delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <LocaleLink
              lang={lang}
              page="contact"
              className="inline-flex min-h-11 items-center justify-center bg-accent px-6 text-sm font-medium text-ink transition-transform duration-150 active:scale-[0.96]"
            >
              {t.primary}
            </LocaleLink>
            <LocaleLink
              lang={lang}
              page="clients"
              className="inline-flex min-h-11 items-center justify-center border border-line-inv px-6 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
            >
              {t.secondary}
            </LocaleLink>
          </div>
          <p className="rise delay-4 mt-12 text-xs uppercase tracking-widest text-muted-inv">{t.edge}</p>
        </div>
      </section>

      <div className="overflow-hidden border-y border-line-inv bg-ink-soft text-paper" aria-hidden>
        <div className="marquee-track flex w-max">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} className="flex">
              {t.ticker.map((item) => (
                <li key={`${copyIndex}-${item}`} className="px-6 py-4 text-sm tracking-wide text-muted-inv">
                  <span className="mr-6 text-accent">/</span>
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">{t.trustKicker}</p>
            <h2 className="mt-3 font-display text-title">{t.trustTitle}</h2>
          </div>
          <p className="text-lg leading-relaxed text-muted md:col-span-7 md:pt-8">{t.trustBody}</p>
        </div>
        <dl className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.map((stat) => (
            <div key={stat.label} className="border-b border-line px-0 py-6 lg:border-b-0 lg:px-6 lg:first:pl-0">
              <dt className="font-display text-4xl text-ink">{stat.value}</dt>
              <dd className="mt-2 text-sm text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ink py-20 text-paper md:py-28">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">{t.sectorKicker}</p>
          <h2 className="mt-3 max-w-2xl font-display text-title">{t.sectorTitle}</h2>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {t.sectors.map((sector) => (
              <LocaleLink
                key={sector.key}
                lang={lang}
                page={sector.key}
                className="group flex flex-col border border-line-inv bg-ink-soft"
              >
                <div className="overflow-hidden">
                  <img
                    src={copy[lang].sectors[sector.key].image}
                    alt={copy[lang].sectors[sector.key].imageAlt}
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-3xl">{sector.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-inv">{sector.body}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm text-accent">
                    {t.explore}
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>↗</span>
                  </span>
                </div>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-12 md:px-6 md:py-28">
        <div className="md:col-span-5">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">{t.commitKicker}</p>
          <h2 className="mt-3 font-display text-title">{t.commitTitle}</h2>
        </div>
        <ol className="md:col-span-7">
          {t.commits.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-6">
              <span className="font-display text-2xl text-accent">0{index + 1}</span>
              <div>
                <h3 className="font-display text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-28">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">{t.processKicker}</p>
          <h2 className="mt-3 max-w-xl font-display text-title">{t.processTitle}</h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {t.steps.map((step, index) => (
              <li key={step.title}>
                <p className="font-display text-6xl text-accent">0{index + 1}</p>
                <h3 className="mt-4 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative min-h-80 bg-ink text-paper">
        <img src="/media/about-wide.png" alt={copy[lang].about.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/72" />
        <blockquote className="relative mx-auto flex min-h-80 max-w-6xl flex-col justify-end px-4 py-16 md:px-6">
          <p className="max-w-3xl font-display text-title">{t.quote}</p>
          <footer className="mt-4 text-sm text-muted-inv">{t.quoteBy}</footer>
        </blockquote>
      </section>

      <section className="grid md:grid-cols-2">
        {t.doors.map((door, index) => (
          <LocaleLink
            key={door.page}
            lang={lang}
            page={door.page}
            className={
              index === 0
                ? "group bg-ink px-6 py-16 text-paper md:px-10 md:py-20"
                : "group bg-accent px-6 py-16 text-ink md:px-10 md:py-20"
            }
          >
            <p className={index === 0 ? "text-xs tracking-widest text-accent" : "text-xs tracking-widest text-ink/70"}>
              {t.doorsKicker} · {door.index}
            </p>
            <h2 className="mt-4 font-display text-title">{door.title}</h2>
            <p className={index === 0 ? "mt-4 max-w-md text-muted-inv" : "mt-4 max-w-md text-ink/80"}>{door.body}</p>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium">
              {nav.talk}
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>↗</span>
            </span>
          </LocaleLink>
        ))}
      </section>

      <CtaBand lang={lang} title={t.ctaTitle} body={t.ctaBody} action={t.ctaAction} />
    </>
  );
}

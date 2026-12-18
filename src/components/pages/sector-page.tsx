import { copy, type Lang, type SectorKey } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export function SectorPage({ lang, sector }: { lang: Lang; sector: SectorKey }) {
  const s = copy[lang].sectors[sector];
  const action = copy[lang].ctaShared;

  return (
    <>
      <PageHero kicker={s.kicker} title={s.title} lede={s.lede} />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div>
          {s.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-relaxed text-muted first:mt-0">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="relative">
          <div className="absolute -bottom-3 -left-3 h-full w-full border border-accent" aria-hidden />
          <img src={s.image} alt={s.imageAlt} className="relative aspect-4/3 w-full object-cover" />
        </div>
      </section>

      <section className="bg-paper-2">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <h2 className="font-display text-title">{s.rolesTitle}</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2">
            {s.roles.map((role) => (
              <li key={role} className="border-t border-line py-3 text-sm leading-relaxed">
                {role}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="max-w-2xl font-display text-title">{s.expertiseTitle}</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {s.points.map((point, index) => (
            <article key={point.title}>
              <p className="font-display text-2xl text-accent">0{index + 1}</p>
              <h3 className="mt-2 font-display text-2xl">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{point.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <h2 className="font-display text-title">{s.processTitle}</h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-2">
            {s.steps.map((step, index) => (
              <li key={step.title} className="border-t border-line-inv pt-5">
                <p className="text-xs tracking-widest text-accent">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-inv">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand lang={lang} title={s.ctaTitle} body={s.ctaBody} action={action} />
    </>
  );
}

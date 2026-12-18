import { copy, type Lang } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export function CareerPage({ lang }: { lang: Lang }) {
  const t = copy[lang].career;
  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 md:px-6 md:py-24">
        {t.services.map((service, index) => (
          <article key={service.title} className="border border-line bg-paper-2 p-6">
            <p className="font-display text-2xl text-accent">0{index + 1}</p>
            <h2 className="mt-2 font-display text-3xl">{service.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{service.body}</p>
          </article>
        ))}
      </section>
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <h2 className="max-w-2xl font-display text-title">{t.approachTitle}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-inv">{t.approachBody}</p>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <Process title={t.resumeTitle} steps={t.resume} />
            <Process title={t.interviewTitle} steps={t.interview} />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="font-display text-title">{t.whyTitle}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {t.why.map((item) => (
            <li key={item} className="border-t border-accent pt-3 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>
      <CtaBand lang={lang} title={copy[lang].home.ctaTitle} body={copy[lang].home.ctaBody} action={copy[lang].ctaShared} />
    </>
  );
}

function Process({ title, steps }: { title: string; steps: readonly { title: string; body: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-3xl">{title}</h3>
      <ol className="mt-6 space-y-5">
        {steps.map((step, index) => (
          <li key={step.title}>
            <p className="text-xs tracking-widest text-accent">0{index + 1}</p>
            <p className="mt-1 font-medium">{step.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-inv">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

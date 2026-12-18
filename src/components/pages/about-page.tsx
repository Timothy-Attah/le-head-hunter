import { copy, type Lang } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export function AboutPage({ lang }: { lang: Lang }) {
  const t = copy[lang].about;
  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:px-6 md:py-24">
        <h2 className="font-display text-title md:col-span-5">{t.approachTitle}</h2>
        <div className="md:col-span-7">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-relaxed text-muted first:mt-0">
              {paragraph}
            </p>
          ))}
        </div>
      </section>
      <section className="relative min-h-72 bg-ink">
        <img src="/media/about-partner.png" alt={t.imageAlt} className="h-96 w-full object-cover md:h-128" />
      </section>
      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <h2 className="max-w-3xl font-display text-title">{t.trust}</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.diffs.map((diff) => (
            <article key={diff.title} className="border-t border-accent pt-4">
              <h3 className="font-display text-2xl">{diff.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{diff.body}</p>
            </article>
          ))}
        </div>
      </section>
      <CtaBand lang={lang} title={copy[lang].home.ctaTitle} body={copy[lang].home.ctaBody} action={copy[lang].ctaShared} />
    </>
  );
}

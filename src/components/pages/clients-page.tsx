import { copy, type Lang } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";

export function ClientsPage({ lang }: { lang: Lang }) {
  const t = copy[lang].clients;
  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div>
          <h2 className="font-display text-title">{t.supportTitle}</h2>
          <ol className="mt-8 space-y-5">
            {t.support.map((item, index) => (
              <li key={item} className="grid grid-cols-[auto_1fr] gap-4 border-t border-line pt-4 text-sm leading-relaxed">
                <span className="font-display text-accent">0{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-ink p-8 text-paper">
          <h2 className="font-display text-3xl">{t.includesTitle}</h2>
          <ul className="mt-6 space-y-3">
            {t.includes.map((item) => (
              <li key={item} className="border-b border-line-inv pb-3 text-sm text-muted-inv">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="grid items-center bg-paper-2 md:grid-cols-2">
        <img src="/media/employers.png" alt={t.imageAlt} className="h-full max-h-128 w-full object-cover" />
        <div className="px-6 py-12 md:px-12">
          <h2 className="font-display text-title">{t.partnerTitle}</h2>
          <p className="mt-4 leading-relaxed text-muted">{t.partnerBody}</p>
        </div>
      </section>
      <CtaBand lang={lang} title={copy[lang].home.ctaTitle} body={copy[lang].home.ctaBody} action={copy[lang].ctaShared} />
    </>
  );
}

import { copy, type Lang } from "@/content/site";
import { CtaBand } from "@/components/site/cta-band";
import { LocaleLink } from "@/components/site/locale-link";
import { PageHero } from "@/components/site/page-hero";

export function CandidatesPage({ lang }: { lang: Lang }) {
  const t = copy[lang].candidates;
  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div>
          <h2 className="font-display text-title">{t.relationshipTitle}</h2>
          <ul className="mt-6 space-y-4">
            {t.relationship.map((item) => (
              <li key={item} className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
                {item}
              </li>
            ))}
          </ul>
          <LocaleLink lang={lang} page="career" className="mt-8 inline-flex min-h-11 items-center text-sm font-medium text-accent">
            {t.careerLink}
          </LocaleLink>
        </div>
        <div>
          <h2 className="font-display text-3xl">{t.rolesTitle}</h2>
          <ul className="mt-6">
            {t.roles.map((role) => (
              <li key={role} className="border-t border-line py-3 text-sm">
                {role}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="relative">
        <img src="/media/about-wide.png" alt={t.imageAlt} className="h-80 w-full object-cover md:h-112" />
      </section>
      <CtaBand lang={lang} title={t.ctaTitle} body={t.ctaBody} action={copy[lang].ctaShared} />
    </>
  );
}

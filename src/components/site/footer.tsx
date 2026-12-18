import { copy, type Lang, type PageKey } from "@/content/site";
import { LocaleLink } from "@/components/site/locale-link";
import { Logo } from "@/components/site/logo";

export function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const practice: { page: PageKey; label: string }[] = [
    { page: "mining", label: t.nav.mining },
    { page: "manufacturing", label: t.nav.manufacturing },
    { page: "heavy", label: t.nav.heavy },
    { page: "clients", label: t.nav.clients },
    { page: "candidates", label: t.nav.candidates },
    { page: "career", label: t.nav.career },
    { page: "about", label: t.nav.about },
  ];

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:px-6">
        <div className="md:col-span-5">
          <Logo lang={lang} tagline />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-inv">{t.footer.blurb}</p>
        </div>
        <div className="md:col-span-4">
          <p className="text-xs uppercase tracking-widest text-accent">{t.footer.practice}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {practice.map((item) => (
              <li key={item.page}>
                <LocaleLink lang={lang} page={item.page} className="text-sm text-paper hover:text-accent">
                  {item.label}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="text-xs uppercase tracking-widest text-accent">{t.footer.visit}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a className="hover:text-accent" href={t.contact.phoneHref}>
                {t.contact.phone}
              </a>
            </li>
            <li>
              <a className="hover:text-accent" href={`mailto:${t.contact.email}`}>
                {t.contact.email}
              </a>
            </li>
            <li className="text-muted-inv">{t.footer.offices}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line-inv">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-inv md:px-6">
          © {new Date().getFullYear()} {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}

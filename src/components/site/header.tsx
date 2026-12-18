"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { copy, swapLocale, type Lang } from "@/content/site";
import { cn } from "@/lib/cn";
import { LocaleLink } from "@/components/site/locale-link";
import { Logo } from "@/components/site/logo";

const sectorPages = ["mining", "manufacturing", "heavy"] as const;

export function Header({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const pathname = usePathname() || `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menu, setMenu] = useState(false);
  const [sectors, setSectors] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setSectors(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-3 focus:text-ink"
      >
        {t.nav.skip}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-200",
          scrolled || menu ? "bg-ink/95 backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 md:h-20 md:px-6">
          <LocaleLink lang={lang} page="home" className="shrink-0">
            <Logo lang={lang} tagline={false} />
          </LocaleLink>

          <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Primary">
            <div
              className="relative"
              onMouseEnter={() => setSectors(true)}
              onMouseLeave={() => setSectors(false)}
            >
              <button
                type="button"
                className="text-sm text-paper"
                aria-expanded={sectors}
                onClick={() => setSectors((v) => !v)}
              >
                {t.nav.sectors}
              </button>
              {sectors ? (
                <div className="absolute top-full left-0 z-50 min-w-56 pt-3">
                  <div className="border border-line-inv bg-ink p-2 shadow-lg">
                    {sectorPages.map((page) => (
                      <LocaleLink
                        key={page}
                        lang={lang}
                        page={page}
                        className="block px-3 py-2.5 text-sm text-paper hover:bg-ink-soft hover:text-accent"
                      >
                        {t.nav[page]}
                      </LocaleLink>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <LocaleLink lang={lang} page="clients" className="text-sm text-paper hover:text-accent">
              {t.nav.clients}
            </LocaleLink>
            <LocaleLink lang={lang} page="candidates" className="text-sm text-paper hover:text-accent">
              {t.nav.candidates}
            </LocaleLink>
            <LocaleLink lang={lang} page="career" className="text-sm text-paper hover:text-accent">
              {t.nav.career}
            </LocaleLink>
            <LocaleLink lang={lang} page="about" className="text-sm text-paper hover:text-accent">
              {t.nav.about}
            </LocaleLink>
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-6">
            <div className="flex overflow-hidden rounded-sm border border-line-inv text-xs font-medium">
              {(["en", "fr"] as const).map((code) => (
                <a
                  key={code}
                  href={swapLocale(pathname, code)}
                  hrefLang={code}
                  aria-current={lang === code ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 min-w-11 items-center justify-center px-2.5",
                    lang === code ? "bg-accent text-ink" : "text-paper",
                  )}
                >
                  {code.toUpperCase()}
                </a>
              ))}
            </div>
            <LocaleLink
              lang={lang}
              page="contact"
              className="hidden min-h-11 items-center bg-accent px-4 text-sm font-medium text-ink transition-transform duration-150 active:scale-[0.96] lg:inline-flex"
            >
              {t.nav.talk}
            </LocaleLink>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center text-paper lg:hidden"
              aria-label={menu ? t.nav.close : t.nav.menu}
              onClick={() => setMenu((v) => !v)}
            >
              {menu ? (
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
            </button>
          </div>
        </div>
      </header>

      {menu ? (
        <div className="fixed inset-0 z-30 overflow-y-auto bg-ink px-6 pt-24 pb-12 text-paper lg:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            <p className="mb-2 text-xs uppercase tracking-widest text-accent">{t.nav.sectors}</p>
            {sectorPages.map((page) => (
              <LocaleLink
                key={page}
                lang={lang}
                page={page}
                className="border-b border-line-inv py-2.5 font-display text-2xl"
              >
                {t.nav[page]}
              </LocaleLink>
            ))}
            {(["clients", "candidates", "career", "about", "contact"] as const).map((page) => (
              <LocaleLink key={page} lang={lang} page={page} className="border-b border-line-inv py-2.5 font-display text-2xl">
                {t.nav[page]}
              </LocaleLink>
            ))}
          </nav>
        </div>
      ) : null}
    </>
  );
}

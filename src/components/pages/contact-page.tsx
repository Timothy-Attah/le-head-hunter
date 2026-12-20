"use client";

import { useEffect, useState, type FormEvent } from "react";
import { copy, type Lang } from "@/content/site";
import { PageHero } from "@/components/site/page-hero";

/**
 * TODO: replace with your real Calendly event URL(s).
 * Example: https://calendly.com/your-username/discovery-call
 * Optional locale: append ?locale=fr for French.
 */
// const CALENDLY_URLS: Record<Lang, string> = {
//   en: "https://calendly.com/YOUR-USERNAME/discovery-call",
//   fr: "https://calendly.com/YOUR-USERNAME/discovery-call?locale=fr",
// };

const CALENDLY_URLS: Record<Lang, string> = {
  en: "https://calendly.com/timothyattah100/30min",
  fr: "https://calendly.com/timothyattah100/30min?locale=fr",
};

export function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const sectors = copy[lang].nav;
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  // Load Calendly widget script once
  useEffect(() => {
    const existing = document.querySelector(
      'script[src="https://assets.calendly.com/assets/external/widget.js"]',
    );
    if (existing) {
      // Re-init if Calendly already loaded (e.g. client navigation)
      // @ts-expect-error Calendly global
      if (window.Calendly?.initInlineWidgets) {
        // @ts-expect-error Calendly global
        window.Calendly.initInlineWidgets();
      }
      return;
    }

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Keep the script for other pages / revisits
    };
  }, [lang]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const who = String(data.get("who") ?? "");
    const sector = String(data.get("sector") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || message.length < 8) {
      setError(t.error);
      setSent(false);
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Le HeadHunter — ${who || "Enquiry"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "—"}`,
        `I am: ${who}`,
        `Sector: ${sector}`,
        "",
        message,
      ].join("\n"),
    );
    setSent(true);
    window.location.href = `mailto:${t.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />

      {/* —— Booking section (Calendly) —— */}
      <section className="bg-paper-2/60">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-accent">
              {t.bookKicker}
            </p>
            <h2 className="mt-3 font-display text-title">{t.bookTitle}</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {t.bookLede}{" "}
              <a
                className="text-accent hover:underline"
                href={`mailto:${t.email}`}
              >
                {t.email}
              </a>
            </p>
          </div>

          {/* Meeting type cards */}
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-line bg-paper p-5 text-left shadow-sm">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-accent" aria-hidden />
                <p className="text-sm font-medium text-ink">
                  {t.bookCard1Title}
                </p>
              </div>
              <p className="mt-2 text-sm font-medium text-accent">
                {t.bookCard1Meta}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t.bookCard1Body}
              </p>
            </div>
            <div className="rounded-md border border-line bg-paper p-5 text-left shadow-sm">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-ink" aria-hidden />
                <p className="text-sm font-medium text-ink">
                  {t.bookCard2Title}
                </p>
              </div>
              <p className="mt-2 text-sm font-medium text-muted">
                {t.bookCard2Meta}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {t.bookCard2Body}
              </p>
            </div>
          </div>

          {/* Calendly embed */}
          <div className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-md border border-line bg-paper shadow-sm">
            <div
              key={lang}
              className="calendly-inline-widget"
              data-url={CALENDLY_URLS[lang]}
              style={{ minWidth: "320px", height: "700px" }}
            />
          </div>
        </div>
      </section>

      {/* —— Message form —— */}
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:px-6 md:py-24">
        <div className="md:col-span-5">
          <h2 className="font-display text-title">{t.messageSectionTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.messageSectionLede}
          </p>

          <ul className="mt-8 space-y-3">
            {t.points.map((point) => (
              <li key={point} className="border-l-2 border-accent pl-4 text-sm">
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-2">
            <a
              className="block font-display text-3xl hover:text-accent"
              href={t.phoneHref}
            >
              {t.phone}
            </a>
            <a
              className="block text-sm hover:text-accent"
              href={`mailto:${t.email}`}
            >
              {t.email}
            </a>
          </div>

          <h3 className="mt-10 font-display text-2xl">{t.asideTitle}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {t.asideBody}
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="border border-line bg-paper-2 p-6 md:col-span-7 md:p-8"
          noValidate
        >
          <h2 className="font-display text-3xl">{t.formTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label={t.name} name="name" autoComplete="name" />
            <Field
              label={t.emailLabel}
              name="email"
              type="email"
              autoComplete="email"
            />
            <Field
              label={t.phoneLabel}
              name="phone"
              type="tel"
              autoComplete="tel"
            />
            <label className="block text-sm">
              <span className="text-muted">{t.iAm}</span>
              <select
                name="who"
                className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink"
                defaultValue={t.employer}
              >
                <option>{t.employer}</option>
                <option>{t.candidate}</option>
                <option>{t.careerSeeker}</option>
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-muted">{t.sector}</span>
              <select
                name="sector"
                className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink"
                defaultValue={t.sectorAny}
              >
                <option>{t.sectorAny}</option>
                <option>{sectors.mining}</option>
                <option>{sectors.manufacturing}</option>
                <option>{sectors.heavy}</option>
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-muted">{t.message}</span>
              <textarea
                name="message"
                rows={5}
                className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink"
              />
            </label>
          </div>

          {error ? (
            <p className="mt-4 text-sm text-accent-deep">{error}</p>
          ) : null}
          {sent ? (
            <p className="mt-4 text-sm leading-relaxed">
              <span className="font-medium">{t.successTitle}</span>{" "}
              {t.successBody}
            </p>
          ) : null}

          <button
            type="submit"
            className="mt-6 inline-flex min-h-11 items-center bg-accent px-6 text-sm font-medium text-ink transition-transform duration-150 active:scale-[0.96]"
          >
            {t.submit}
          </button>
        </form>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="text-muted">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink"
      />
    </label>
  );
}

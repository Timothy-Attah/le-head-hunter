"use client";

import { useState, type FormEvent } from "react";
import { copy, type Lang } from "@/content/site";
import { PageHero } from "@/components/site/page-hero";

export function ContactPage({ lang }: { lang: Lang }) {
  const t = copy[lang].contact;
  const sectors = copy[lang].nav;
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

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
      [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || "—"}`, `I am: ${who}`, `Sector: ${sector}`, "", message].join("\n"),
    );
    setSent(true);
    window.location.href = `mailto:${t.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} lede={t.lede} />
      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-12 md:px-6 md:py-24">
        <div className="md:col-span-5">
          <ul className="space-y-3">
            {t.points.map((point) => (
              <li key={point} className="border-l-2 border-accent pl-4 text-sm">
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-2">
            <a className="block font-display text-3xl hover:text-accent" href={t.phoneHref}>
              {t.phone}
            </a>
            <a className="block text-sm hover:text-accent" href={`mailto:${t.email}`}>
              {t.email}
            </a>
          </div>
          <h2 className="mt-10 font-display text-3xl">{t.asideTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.asideBody}</p>
        </div>
        <form onSubmit={onSubmit} className="border border-line bg-paper-2 p-6 md:col-span-7 md:p-8" noValidate>
          <h2 className="font-display text-3xl">{t.formTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label={t.name} name="name" autoComplete="name" />
            <Field label={t.emailLabel} name="email" type="email" autoComplete="email" />
            <Field label={t.phoneLabel} name="phone" type="tel" autoComplete="tel" />
            <label className="block text-sm">
              <span className="text-muted">{t.iAm}</span>
              <select name="who" className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink" defaultValue={t.employer}>
                <option>{t.employer}</option>
                <option>{t.candidate}</option>
                <option>{t.careerSeeker}</option>
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-muted">{t.sector}</span>
              <select name="sector" className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink" defaultValue={t.sectorAny}>
                <option>{t.sectorAny}</option>
                <option>{sectors.mining}</option>
                <option>{sectors.manufacturing}</option>
                <option>{sectors.heavy}</option>
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-muted">{t.message}</span>
              <textarea name="message" rows={5} className="mt-1 w-full border border-line bg-paper px-3 py-3 text-ink" />
            </label>
          </div>
          {error ? <p className="mt-4 text-sm text-accent-deep">{error}</p> : null}
          {sent ? (
            <p className="mt-4 text-sm leading-relaxed">
              <span className="font-medium">{t.successTitle}</span> {t.successBody}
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

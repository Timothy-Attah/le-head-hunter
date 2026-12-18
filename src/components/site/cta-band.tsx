import type { Lang } from "@/content/site";
import { LocaleLink } from "@/components/site/locale-link";

export function CtaBand({
  lang,
  title,
  body,
  action,
}: {
  lang: Lang;
  title: string;
  body: string;
  action: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/cta.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 bg-ink/75" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 py-20 md:flex-row md:items-end md:justify-between md:px-6 md:py-28">
        <div className="max-w-xl">
          <h2 className="font-display text-title">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-muted-inv">{body}</p>
        </div>
        <LocaleLink
          lang={lang}
          page="contact"
          className="inline-flex min-h-11 items-center justify-center bg-accent px-6 text-sm font-medium text-ink transition-transform duration-150 active:scale-[0.96]"
        >
          {action}
        </LocaleLink>
      </div>
    </section>
  );
}

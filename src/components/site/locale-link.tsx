import Link from "next/link";
import type { Lang, PageKey } from "@/content/site";
import { pagePath } from "@/content/site";

export function LocaleLink({
  lang,
  page,
  className,
  children,
  onClick,
}: {
  lang: Lang;
  page: PageKey;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link href={pagePath(lang, page)} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

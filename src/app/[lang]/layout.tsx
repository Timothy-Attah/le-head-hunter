import { notFound } from "next/navigation";
import { isLang, type Lang } from "@/content/site";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang = raw as Lang;
  return (
    <div className="min-h-svh bg-paper text-ink">
      <Header lang={lang} />
      <main id="content">{children}</main>
      <Footer lang={lang} />
    </div>
  );
}

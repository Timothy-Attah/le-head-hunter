import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy, isLang, type Lang } from "@/content/site";
import { ContactPage } from "@/components/pages/contact-page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLang(raw)) return {};
  const page = copy[raw as Lang].contact;
  return { title: page.metaTitle, description: page.metaDescription };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  return <ContactPage lang={raw as Lang} />;
}

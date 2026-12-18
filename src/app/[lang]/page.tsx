import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { copy, isLang, type Lang } from "@/content/site";
import { HomePage } from "@/components/pages/home-page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  if (!isLang(raw)) return {};
  return { title: copy[raw as Lang].metaHomeTitle, description: copy[raw as Lang].metaHomeDescription };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  return <HomePage lang={raw as Lang} />;
}

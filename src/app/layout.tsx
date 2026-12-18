import type { Metadata } from "next";
import { Outfit, Fraunces } from "next/font/google";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Le HeadHunter — Talent for mining, manufacturing and heavy industry", template: "%s | Le HeadHunter" },
  description: "Canada bilingual headhunting for mining, manufacturing and heavy industry.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Le HeadHunter", description: "Recruitment for mining, manufacturing and heavy industry.", images: ["/og.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${fraunces.variable} font-sans antialiased bg-paper text-ink`}>{children}</body>
    </html>
  );
}

import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-9", className)} aria-hidden>
      <g className="fill-current">
        <rect x="4" y="6" width="3.4" height="20" />
        <rect x="10.6" y="6" width="3.2" height="20" />
        <rect x="4" y="14.2" width="9.8" height="3.4" />
        <rect x="14.4" y="14.2" width="7.2" height="3.4" />
      </g>
      <rect x="20.2" y="6" width="3.6" height="20" className="fill-accent" />
    </svg>
  );
}

export function Logo({
  lang,
  tone = "light",
  tagline,
}: {
  lang: "en" | "fr";
  tone?: "light" | "dark";
  tagline: boolean;
}) {
  const light = tone === "light";
  return (
    <span className={cn("flex items-center gap-2.5", light ? "text-paper" : "text-ink")}>
      <Mark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg tracking-tight">
          Le <span className="italic text-accent">Head</span>Hunter
        </span>
        {tagline ? (
          <span className={cn("mt-1 text-xs uppercase tracking-widest", light ? "text-muted-inv" : "text-muted")}>
            {lang === "fr" ? "Stratégie · Recrutement" : "Strategy · Recruitment"}
          </span>
        ) : null}
      </span>
    </span>
  );
}

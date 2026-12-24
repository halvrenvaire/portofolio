import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  description,
  tone = "light",
  className,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  aside?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("relative isolate mb-12 grid gap-6 md:mb-16 lg:grid-cols-12 lg:items-end", className)}>
      {/* Decoration: oversized outlined index and a turning dashed orbit */}
      <div aria-hidden className="pointer-events-none absolute -top-10 right-0 -z-10 hidden select-none md:block">
        <svg viewBox="0 0 200 200" className="orbit-spin absolute -top-6 -right-6 size-56 text-steel-500/25">
          <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeDasharray="3 9" />
          <circle cx="100" cy="100" r="70" fill="none" stroke="currentColor" strokeOpacity="0.6" />
          <circle cx="100" cy="4" r="4" fill="currentColor" />
        </svg>
        <span
          className={cn(
            "relative font-display text-[11rem] leading-none font-extrabold tracking-[-0.06em]",
            dark ? "text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.08)]" : "section-numeral",
          )}
        >
          {index}
        </span>
      </div>
      <div className="lg:col-span-8">
        <p className={cn("label-mono mb-5 flex items-center gap-3", dark ? "text-steel-400" : "text-steel-500")}>
          <span>{index}</span>
          <span aria-hidden className={cn("h-px w-8", dark ? "bg-white/25" : "bg-line-strong")} />
          <span>{label}</span>
        </p>
        <h2 className={cn("title-mask text-h2 font-bold", dark ? "text-white" : "text-navy-950")}>{title}</h2>
      </div>
      {(description || aside) && (
        <div className="lg:col-span-4">
          {description && (
            <p className={cn("text-base leading-relaxed", dark ? "text-white/65" : "text-slate-500")}>{description}</p>
          )}
          {aside}
        </div>
      )}
    </Reveal>
  );
}

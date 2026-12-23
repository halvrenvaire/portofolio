import { cn, isPlaceholder } from "@/lib/utils";

export function Tag({ children, className, tone = "light" }: { children: string; className?: string; tone?: "light" | "dark" }) {
  const placeholder = isPlaceholder(children);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.75rem] leading-5",
        tone === "light" ? "border-line bg-white text-navy-800" : "border-white/15 bg-white/5 text-white/80",
        placeholder && "border-dashed border-steel-500/50 text-steel-500",
        className,
      )}
    >
      {children}
    </span>
  );
}

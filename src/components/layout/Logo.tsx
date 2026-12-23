import Image from "next/image";
import Link from "next/link";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <Link
      href="/"
      className={cn("group inline-flex min-h-11 items-center gap-2.5", className)}
      aria-label={`${profile.shortName} — beranda`}
    >
      <span aria-hidden className="relative size-9 shrink-0">
        <Image
          src="/images/avatar-chibi.jpg"
          alt=""
          width={72}
          height={72}
          priority
          className={cn(
            "size-9 rounded-full object-cover ring-2 transition-transform duration-300 group-hover:scale-105",
            dark ? "ring-white/80" : "ring-navy-950/10",
          )}
        />
        <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full border-2 bg-steel-500" style={{ borderColor: dark ? "#0B1730" : "#fff" }} />
      </span>
      <span className={cn("font-display text-[1.05rem] font-bold tracking-[-0.02em]", dark ? "text-white" : "text-navy-950")}>
        {profile.shortName}
        <span className="text-steel-500">.</span>
      </span>
    </Link>
  );
}

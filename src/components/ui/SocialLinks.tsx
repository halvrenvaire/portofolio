import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";
import { SocialIcon } from "./BrandIcons";

/** Icon row of verified social links. Unverified links (no href) are hidden. */
export function SocialLinks({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const items = socials.filter((s) => s.href);
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {items.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target={s.key === "email" ? undefined : "_blank"}
            rel={s.key === "email" ? undefined : "noopener noreferrer"}
            aria-label={s.label}
            className={cn(
              "grid size-11 place-items-center rounded-full border transition-colors duration-300",
              tone === "light"
                ? "border-line text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white"
                : "border-white/15 text-white/80 hover:border-white hover:text-white",
            )}
          >
            <SocialIcon name={s.key} className="size-[1.125rem]" />
          </a>
        </li>
      ))}
    </ul>
  );
}

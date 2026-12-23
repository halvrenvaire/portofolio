import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold tracking-[-0.005em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-soft active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary: "bg-navy-950 text-white hover:bg-navy-800 shadow-soft hover:shadow-lift",
  secondary: "border border-line-strong bg-white text-navy-950 hover:border-navy-950",
  ghost: "px-2 text-navy-950 hover:text-steel-500",
  light: "bg-white text-navy-950 hover:bg-cloud",
  "outline-light": "border border-white/25 text-white hover:border-white hover:bg-white/5",
};

export function buttonClass(variant: Variant = "primary", className?: string) {
  return cn(base, variants[variant], className);
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href" | "className" | "children"
>) {
  const cls = buttonClass(variant, className);
  if (isExternal(href) || href.startsWith("mailto:") || href.endsWith(".pdf")) {
    const external = isExternal(href);
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

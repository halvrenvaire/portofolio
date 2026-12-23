import { Download } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink, buttonClass } from "./ButtonLink";
import { cn } from "@/lib/utils";

/**
 * Download CV button. Until a CV file is provided (profile.cv.available), it
 * renders as a non-interactive pill so visitors never hit a broken link.
 */
export function CvButton({
  variant = "secondary",
  className,
  label = "Unduh CV",
}: {
  variant?: "primary" | "secondary" | "light" | "outline-light";
  className?: string;
  label?: string;
}) {
  if (profile.cv.available) {
    return (
      <ButtonLink href={profile.cv.href} variant={variant} className={className} download>
        <Download aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        {label}
      </ButtonLink>
    );
  }
  return (
    <span
      className={cn(buttonClass(variant, className), "cursor-not-allowed opacity-60 active:scale-100")}
      aria-disabled="true"
      title="CV segera tersedia"
    >
      <Download aria-hidden className="size-4" />
      {label}
      <span className="sr-only">(segera tersedia)</span>
    </span>
  );
}

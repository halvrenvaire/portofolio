import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h1", "h2", "h3", "lead"],
    },
  },
});

/** Join class names; later Tailwind utilities override conflicting earlier ones. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return twMerge(classes.filter(Boolean).join(" "));
}

/** True when a content string is an editable placeholder such as "[Full Name]". */
export function isPlaceholder(value?: string | null): boolean {
  if (!value) return true;
  return /^\[.*\]$/.test(value.trim());
}

export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

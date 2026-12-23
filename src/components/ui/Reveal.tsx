"use client";

import { useEffect, useRef, type ReactNode } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Fade-up on first scroll into view.
 *
 * Content is visible in the server HTML. Hiding only happens when the inline
 * script in the root layout has added `js-reveal` to <html>, and that class is
 * removed again if the app's JavaScript never starts, so content can never get
 * stuck invisible. Reduced motion is handled in CSS.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "article" | "section";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    window.__revealReady = true;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.revealed = "";
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}

"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Scroll-linked motion used across the page. Everything here only moves with
 * transforms, opacity or clip-path, and renders static content when the user
 * prefers reduced motion.
 */

/** Thin bar at the top of the window that fills as the page is scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-steel-500 via-steel-400 to-sky-300"
      style={{ scaleX }}
    />
  );
}

/**
 * Moves its children at a different speed from the page while it crosses the
 * viewport. `speed` is the total travel in px (positive drifts up), `fade`
 * fades the content out as it leaves the top.
 */
export function Parallax({
  children,
  className,
  speed = 80,
  fade = false,
  exitOnly = false,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  fade?: boolean;
  /** Only animate while the element scrolls out of the top (for the hero). */
  exitOnly?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: exitOnly ? ["start start", "end start"] : ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], exitOnly ? [0, -speed] : [speed / 2, -speed / 2]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, fade ? 0 : 1]);
  if (reduce)
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  return (
    <motion.div ref={ref} className={className} style={{ y, opacity }}>
      {children}
    </motion.div>
  );
}

/**
 * A section whose top edge enters on a slant and levels out as it scrolls in,
 * so contrasting sections slide over the previous one like a panel.
 */
export function AngledSection({
  children,
  className,
  slant = 6,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  /** How far the left end of the top edge starts lower than the right, in rem. */
  slant?: number;
  id?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] });
  const edge = useTransform(scrollYProgress, [0, 1], [slant, 0]);
  const clipPath = useTransform(edge, (e: number) => `polygon(0 ${e}rem, 100% 0, 100% 100%, 0 100%)`);
  if (reduce) {
    return (
      <section ref={ref} className={className} {...rest}>
        {children}
      </section>
    );
  }
  return (
    <motion.section ref={ref} className={className} style={{ clipPath }} {...rest}>
      {children}
    </motion.section>
  );
}

function MarqueeRow({ words, x, outline }: { words: string[]; x: MotionValue<string>; outline?: boolean }) {
  const row = [...words, ...words, ...words];
  return (
    <motion.div className="flex shrink-0 gap-10 whitespace-nowrap will-change-transform" style={{ x }}>
      {row.map((w, i) => (
        <span
          key={i}
          className={cn(
            "font-display text-[clamp(2.75rem,1.5rem+6vw,7.5rem)] leading-none font-extrabold tracking-[-0.04em]",
            outline ? "marquee-outline" : "text-navy-950",
          )}
        >
          {w}
          <span aria-hidden className="ml-10 text-steel-400">
            ✦
          </span>
        </span>
      ))}
    </motion.div>
  );
}

/** Two rows of oversized words that slide in opposite directions as you scroll. */
export function ScrollMarquee({ words, className }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ["-10%", "-10%"] : ["0%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ["-20%", "-20%"] : ["-35%", "-5%"]);
  return (
    <div ref={ref} aria-hidden className={cn("flex flex-col gap-3 overflow-hidden py-10 select-none md:py-16", className)}>
      <MarqueeRow words={words} x={x1} />
      <MarqueeRow words={[...words].reverse()} x={x2} outline />
    </div>
  );
}

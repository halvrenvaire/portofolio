"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** Playful "prompts" shown in a hologram bubble next to the head in Tech mode. */
const PROMPTS = [
  "halo claude, build gta 6, no mistakes",
  "tolong fix bug ini, jangan bikin bug baru ya",
  "bikinin startup unicorn, deadline besok pagi",
  "kenapa kode saya jalan? saya juga bingung",
  "it works on my machine ✅",
  "git push --force (bismillah)",
  "AI, tolong kerjain tugas kuliah... eh bercanda",
  "npm install motivasi",
  "99 bugs in the code... fix one... 127 bugs",
  "ctrl+c ctrl+v dari stack overflow",
];

const HOLD_MS = 3000;
const TYPE_MS = 32;

/**
 * Types out a random prompt, holds it for about 3 seconds, then moves on to
 * another one. With reduced motion the text simply swaps.
 */
export function HoloPrompt({ active, className }: { active: boolean; className?: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const text = PROMPTS[index];
    let chars = reduce ? text.length : 0;
    let timer: ReturnType<typeof setTimeout>;

    const next = () => {
      setIndex((i) => {
        let n = Math.floor(Math.random() * PROMPTS.length);
        if (n === i) n = (n + 1) % PROMPTS.length;
        return n;
      });
    };
    const type = () => {
      setShown(chars);
      if (chars < text.length) {
        chars += 1;
        timer = setTimeout(type, TYPE_MS);
      } else {
        timer = setTimeout(next, HOLD_MS);
      }
    };
    timer = setTimeout(type, reduce ? 0 : 250);
    return () => clearTimeout(timer);
  }, [active, index]);

  if (!active) return null;
  const text = PROMPTS[index];

  return (
    <div
      aria-hidden
      className={cn(
        "holo-bubble pointer-events-none absolute max-w-[15rem] rounded-xl border border-sky-300/40 bg-sky-400/10 px-3 py-2 font-mono text-[0.62rem] leading-snug text-sky-100 shadow-[0_0_24px_rgb(56_189_248/0.35)] backdrop-blur-[2px] sm:text-xs",
        className,
      )}
    >
      <span className="text-sky-300">&gt; </span>
      {text.slice(0, shown)}
      <span className="ml-0.5 inline-block w-[0.5em] animate-pulse bg-sky-200/80 motion-reduce:animate-none">&nbsp;</span>
    </div>
  );
}

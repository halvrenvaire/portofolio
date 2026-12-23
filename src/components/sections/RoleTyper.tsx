"use client";

import { useEffect, useState } from "react";

/**
 * Types each role in turn, then deletes it. Screen readers get the full list
 * once; with reduced motion the first role is shown without animation.
 */
export function RoleTyper({ roles, className }: { roles: string[]; className?: string }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(roles[0] ?? "");
  const [phase, setPhase] = useState<"hold" | "delete" | "type">("hold");

  useEffect(() => {
    if (roles.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = roles[index];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "hold") t = setTimeout(() => setPhase("delete"), 2200);
    else if (phase === "delete") {
      if (text.length) t = setTimeout(() => setText(text.slice(0, -1)), 28);
      else {
        const next = (index + 1) % roles.length;
        t = setTimeout(() => {
          setIndex(next);
          setPhase("type");
        }, 250);
      }
    } else if (text.length < target.length) t = setTimeout(() => setText(target.slice(0, text.length + 1)), 55);
    else t = setTimeout(() => setPhase("hold"), 0);
    return () => clearTimeout(t);
  }, [roles, index, text, phase]);

  return (
    <span className={className}>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden>
        <span className="text-steel-400">&gt;</span> {text}
        <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.15em] animate-[caret_1s_steps(1)_infinite] bg-steel-400 motion-reduce:animate-none" />
      </span>
    </span>
  );
}

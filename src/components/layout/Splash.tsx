"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const DURATION = 3000;
const EXIT = 600;

/**
 * Welcome screen shown for three seconds on the first page load of a visit
 * (once per browser tab session). The chibi avatar waves while a progress bar
 * fills, then the screen fades away. Without JavaScript it never appears, and
 * a head script removes it if the app fails to start.
 */
export function Splash() {
  const [state, setState] = useState<"show" | "leave" | "done">("show");

  useEffect(() => {
    const html = document.documentElement;
    // Already seen this session: CSS hides the splash, nothing to run.
    if (html.classList.contains("splash-off")) return;
    html.style.overflow = "hidden";
    const t1 = setTimeout(() => setState("leave"), DURATION);
    const t2 = setTimeout(() => {
      setState("done");
      html.style.overflow = "";
      html.classList.add("splash-off");
      (window as unknown as { __splashDone?: boolean }).__splashDone = true;
      try {
        sessionStorage.setItem("splash-seen", "1");
      } catch {}
    }, DURATION + EXIT);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      html.style.overflow = "";
    };
  }, []);

  if (state === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat"
      className="splash theme-base fixed inset-0 z-[100] grid place-items-center bg-navy-950 text-white transition-[opacity,transform] duration-[600ms] ease-out-soft data-[leave=true]:pointer-events-none data-[leave=true]:scale-[1.04] data-[leave=true]:opacity-0"
      data-leave={state === "leave"}
    >
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="splash-bob relative size-52 sm:size-60">
          <div className="absolute -inset-3 rounded-full bg-steel-500/25 blur-2xl" />
          <div className="relative size-full overflow-hidden rounded-full ring-2 ring-steel-400/60 ring-offset-4 ring-offset-navy-950">
            <Image src="/images/loader/chibi-wave-base.jpg" alt="" fill sizes="240px" priority className="object-cover" />
            <Image
              src="/images/loader/chibi-wave-hand.png"
              alt=""
              width={128}
              height={151}
              priority
              className="splash-wave absolute"
              style={{ left: "66.67%", top: "44.87%", width: "25%", height: "29.49%", transformOrigin: "29.2% 89.1%" }}
            />
          </div>
        </div>

        <p className="splash-rise mt-8 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Halo, saya {profile.fullName.split(" ")[0]}!
        </p>
        <p className="splash-rise mt-2 font-mono text-xs tracking-[0.14em] text-white/60 uppercase [animation-delay:120ms]">
          Memuat portofolio
        </p>
        <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="splash-bar h-full rounded-full bg-gradient-to-r from-steel-500 to-steel-400" />
        </div>
      </div>
    </div>
  );
}

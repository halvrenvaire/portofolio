"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Cpu, MousePointer2 } from "lucide-react";
import type { Profile } from "@/lib/types";
import { cn } from "@/lib/utils";
import { HoloPrompt } from "./HoloPrompt";
import { StandInPhoto, StandInTech } from "./HeroStandIns";

const SPOT = 150; // spotlight radius in px
const SIZES = "(min-width: 1024px) 40vw, 26rem";
/**
 * Box for the floating figure and its projector base: the full frame height at
 * the images' own aspect ratio, so nothing (feet, rings) is cropped off.
 */
const HOLO_BOX = "absolute top-[4%] h-[78%] left-1/2 lg:top-0 lg:h-[88%] aspect-[831/1248] -translate-x-1/2 lg:left-[56%]";

/**
 * Interactive hero visual:
 * - hovering reveals the hologram/tech image in a circle that follows the cursor,
 * - the Tech mode toggle shows the whole hologram image.
 * The toggle also works on touch screens and with the keyboard.
 */
export function HeroReveal({
  visual,
  className,
  overlay,
  controlsClassName,
  sizes = SIZES,
}: {
  visual: Profile["heroVisual"];
  className?: string;
  /** Rendered above the image layers (e.g. gradients that blend into the page). */
  overlay?: React.ReactNode;
  controlsClassName?: string;
  sizes?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [hovering, setHovering] = useState(false);
  const [tech, setTech] = useState(false);

  const setPoint = useCallback((clientX: number, clientY: number) => {
    const el = frame.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - r.left}px`);
      el.style.setProperty("--my", `${clientY - r.top}px`);
    });
  }, []);

  // Touch: tap (or press and drag) shows the scan circle, which fades after a moment.
  const touchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touchDown = useRef(false);
  const endTouch = (delay: number) => {
    touchDown.current = false;
    clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setHovering(false), delay);
  };

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      clearTimeout(touchTimer.current);
    },
    [],
  );

  const spotOn = hovering && !tech;
  const objectPosition = visual.focus;

  return (
    <div
      ref={frame}
      data-tech={tech || undefined}
      className={cn("hero-reveal-frame relative size-full select-none overflow-hidden", className)}
      style={{ "--mx": "50%", "--my": "40%", "--r": spotOn ? `${SPOT}px` : "0px" } as React.CSSProperties}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setPoint(e.clientX, e.clientY);
          setHovering(true);
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse" || touchDown.current) setPoint(e.clientX, e.clientY);
      }}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovering(false)}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" || (e.target as HTMLElement).closest("button")) return;
        clearTimeout(touchTimer.current);
        touchDown.current = true;
        setPoint(e.clientX, e.clientY);
        setHovering(true);
      }}
      onPointerUp={(e) => e.pointerType !== "mouse" && touchDown.current && endTouch(2200)}
      onPointerCancel={(e) => e.pointerType !== "mouse" && endTouch(900)}
    >
      {/* 1. Photo */}
      <div className="absolute inset-0">
        {visual.photo ? (
          <Image
            src={visual.photo.src}
            alt={visual.photo.alt}
            fill
            priority
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition }}
          />
        ) : (
          <StandInPhoto />
        )}
      </div>

      {/* 1b. Hologram uncovered by the wave sweep (clip-path driven by HeroScanWave) */}
      <div aria-hidden className="hero-wave-holo absolute inset-0 overflow-hidden" style={{ clipPath: "inset(100% 0 0 0)" }}>
        {visual.tech ? (
          <Image src={visual.tech.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition }} />
        ) : (
          <StandInTech />
        )}
      </div>

      {/* 2. Hologram image revealed in a circle under the cursor */}
      <div aria-hidden className="hero-reveal-mask absolute inset-0 overflow-hidden">
        {visual.tech ? (
          <Image src={visual.tech.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition }} />
        ) : (
          <StandInTech />
        )}
      </div>

      {/* 2b. Mirror: inside the circle, areas the wave already turned into hologram show the photo */}
      <div aria-hidden className="hero-wave-holo absolute inset-0 overflow-hidden" style={{ clipPath: "inset(100% 0 0 0)" }}>
        <div className="hero-reveal-mask absolute inset-0">
          {visual.photo ? (
            <Image src={visual.photo.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition }} />
          ) : (
            <StandInPhoto />
          )}
        </div>
      </div>

      {/* 3. Hologram / tech image (Tech mode) */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 transition-[opacity,transform] duration-700 ease-out-soft",
          tech ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0",
        )}
      >
        {visual.figure ? (
          <>
            {/* Floating hologram figure over a dark grid stage (its projector base is drawn above the overlay) */}
            <div className="holo-stage absolute inset-0" />
            <div className={HOLO_BOX}>
              <div className={cn("absolute inset-0", tech && "holo-float")}>
                <Image src={visual.figure.src} alt="" fill sizes={sizes} className="object-contain" />
                <HoloPrompt active={tech} className="top-[17%] right-[64%] max-w-[9.5rem] lg:top-[23%] lg:right-auto lg:left-[60%] lg:max-w-[15rem]" />
              </div>
            </div>
          </>
        ) : visual.tech ? (
          <Image src={visual.tech.src} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition }} />
        ) : (
          <StandInTech />
        )}
        {tech && <div className="holo-scanlines pointer-events-none absolute inset-0" />}
      </div>

      {overlay}

      {/* Projector base for the floating figure, above the blend gradients so it stays bright */}
      {visual.figure?.base && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out-soft",
            tech ? "opacity-100" : "opacity-0",
          )}
        >
          <div className={HOLO_BOX}>
            <Image src={visual.figure.base} alt="" fill sizes={sizes} className="object-contain" />
          </div>
        </div>
      )}


      {/* Ring tracing the spotlight edge */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-0 left-0 rounded-full border border-steel-400/80 shadow-[0_0_0_6px_rgb(57_118_185/0.12)] transition-opacity duration-300",
          spotOn ? "opacity-100" : "opacity-0",
        )}
        style={{
          width: SPOT * 2,
          height: SPOT * 2,
          transform: `translate(calc(var(--mx) - ${SPOT}px), calc(var(--my) - ${SPOT}px))`,
        }}
      />

      {/* Controls */}
      <div className={cn("absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-4", controlsClassName)}>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 font-mono text-[0.7rem] text-navy-800 backdrop-blur transition-opacity duration-300",
            (hovering || tech) && "opacity-0",
          )}
        >
          <MousePointer2 aria-hidden className="size-3.5" />
          <span className="[@media(hover:none)]:hidden">Arahkan untuk memindai</span>
          <span className="hidden [@media(hover:none)]:inline">Ketuk untuk memindai</span>
        </span>
        <button
          type="button"
          aria-pressed={tech}
          onClick={() => setTech((v) => !v)}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-navy-950/90 px-4 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-navy-950"
        >
          <Cpu aria-hidden className="size-4" />
          {tech ? "Lihat foto" : "Mode Tech"}
          <span className="sr-only">
            {tech ? "— kembali ke foto" : `— tampilkan versi hologram${visual.tech?.alt ? `: ${visual.tech.alt}` : ""}`}
          </span>
        </button>
      </div>
    </div>
  );
}

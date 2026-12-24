"use client";

import { useEffect, useRef } from "react";

/**
 * A flowing "sonar" sweep over the hero photo: a band of glowing wavy lines
 * that drifts downward while the waves keep rolling. On one pass the area the
 * wave has crossed turns into the hologram, on the next pass it turns back
 * into the photo. It does this by clipping the `.hero-wave-holo` layers of the
 * surrounding `.hero-reveal-frame` to the wave's shape. Hidden when the user prefers reduced motion; pauses off-screen
 * and when the tab is hidden.
 */
export function HeroScanWave({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const holos = Array.from(canvas.closest(".hero-reveal-frame")?.querySelectorAll<HTMLElement>(".hero-wave-holo") ?? []);
    // Phones and tablets get a lighter mode: 1x canvas resolution and ~30fps redraws.
    // The motion is slow and the lines are thin, so it looks the same for far less work.
    const lite = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    const dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const t0 = performance.now();
    const CYCLE = 7800; // ms for one sweep from top to bottom

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Smooth in-out easing so the sweep slows near the edges.
    const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

    const wave = (x: number, t: number, phase: number, amp: number) =>
      Math.sin(x * 0.0085 + t * 1.6 + phase) * amp +
      Math.sin(x * 0.019 - t * 1.1 + phase * 1.7) * amp * 0.45;

    const draw = (now: number) => {
      const t = (now - t0) / 1000;
      const p = ((now - t0) % CYCLE) / CYCLE;
      const fade = Math.min(1, p / 0.12, (1 - p) / 0.18);
      const baseY = -80 + ease(p) * (h + 160);
      const amp = Math.max(10, h * 0.022);
      const step = w < 640 ? 12 : 8;

      // Even passes uncover the hologram above the wave; odd passes bring the photo back.
      if (holos.length) {
        const toHolo = Math.floor((now - t0) / CYCLE) % 2 === 0;
        const edge = toHolo ? 0 : h;
        const pts = [`0px ${edge}px`, `${w}px ${edge}px`];
        const n = 48;
        for (let k = n; k >= 0; k--) {
          const x = (w * k) / n;
          pts.push(`${x.toFixed(1)}px ${(baseY + wave(x, t, 0, amp)).toFixed(1)}px`);
        }
        const clip = `polygon(${pts.join(",")})`;
        for (const el of holos) el.style.clipPath = clip;
      }

      ctx.clearRect(0, 0, w, h);
      if (fade <= 0) return;

      // Soft glow band trailing above the leading wave.
      const band = ctx.createLinearGradient(0, baseY - 140, 0, baseY + 10);
      band.addColorStop(0, "rgba(57,118,185,0)");
      band.addColorStop(1, `rgba(91,147,209,${0.16 * fade})`);
      ctx.fillStyle = band;
      ctx.beginPath();
      ctx.moveTo(0, baseY - 140);
      ctx.lineTo(w, baseY - 140);
      for (let x = w; x >= 0; x -= step) ctx.lineTo(x, baseY + wave(x, t, 0, amp));
      ctx.closePath();
      ctx.fill();

      // Leading wave plus fainter echoes behind it.
      const lines = [
        { off: 0, alpha: 0.85, width: 2, phase: 0, glow: true },
        { off: -22, alpha: 0.38, width: 1.2, phase: 0.9, glow: false },
        { off: -46, alpha: 0.22, width: 1, phase: 1.8, glow: false },
        { off: -74, alpha: 0.12, width: 1, phase: 2.6, glow: false },
      ];
      for (const l of lines) {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, "rgba(147,190,236,0)");
        g.addColorStop(0.3, `rgba(147,190,236,${l.alpha * fade})`);
        g.addColorStop(0.7, `rgba(190,220,250,${l.alpha * fade})`);
        g.addColorStop(1, "rgba(147,190,236,0)");
        const path = new Path2D();
        for (let x = 0; x <= w + step; x += step) {
          const y = baseY + l.off + wave(x, t, l.phase, amp * (1 - l.off / 160));
          if (x === 0) path.moveTo(x, y);
          else path.lineTo(x, y);
        }
        ctx.strokeStyle = g;
        if (l.glow) {
          // Cheap glow: wide, faint strokes under the line instead of shadowBlur.
          ctx.globalAlpha = 0.12;
          ctx.lineWidth = 12;
          ctx.stroke(path);
          ctx.globalAlpha = 0.25;
          ctx.lineWidth = 5;
          ctx.stroke(path);
          ctx.globalAlpha = 1;
        }
        ctx.lineWidth = l.width;
        ctx.stroke(path);
      }

      // A few sparks riding the leading wave.
      for (let i = 0; i < 5; i++) {
        const x = ((t * 60 + i * (w / 5)) % (w * 0.8)) + w * 0.1;
        const y = baseY + wave(x, t, 0, amp);
        ctx.fillStyle = `rgba(220,236,255,${0.9 * fade})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let last = 0;
    const loop = (now: number) => {
      if (!lite || now - last > 30) {
        last = now;
        draw(now);
      }
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    start();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}

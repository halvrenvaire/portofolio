"use client";

import { useEffect, useRef } from "react";

/**
 * Animated background for the hero: drifting nodes joined by faint, gently bending curves,
 * pulled gently toward the cursor. Pauses when off-screen or when the tab is
 * hidden, and draws a single still frame when the user prefers reduced motion.
 */
export function HeroNetwork({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones and tablets get a lighter mode: 1x canvas resolution and ~30fps redraws.
    // The motion is slow and the lines are thin, so it looks the same for far less work.
    const lite = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    const dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let visible = true;
    const LINK = 130;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = () => {
      const time = performance.now() / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        if (!reduce) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 200 * 200) {
            n.vx += dx * 0.00002;
            n.vy += dy * 0.00002;
          }
          n.vx = Math.max(-0.6, Math.min(0.6, n.vx));
          n.vy = Math.max(-0.6, Math.min(0.6, n.vy));
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = w + 20;
          if (n.x > w + 20) n.x = -20;
          if (n.y < -20) n.y = h + 20;
          if (n.y > h + 20) n.y = -20;
        }
      }
      // Links are grouped into a few opacity buckets so each bucket is one stroke call.
      const buckets: Path2D[] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > LINK || Math.abs(dy) > LINK) continue;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            // Bow each link gently so the mesh feels fluid, not rigid.
            const bend = Math.sin(time * 0.9 + i * 0.7 + j * 0.3) * d * 0.22;
            const path = buckets[Math.min(3, Math.floor((d / LINK) * 4))];
            path.moveTo(a.x, a.y);
            path.quadraticCurveTo((a.x + b.x) / 2 - (dy / d) * bend, (a.y + b.y) / 2 + (dx / d) * bend, b.x, b.y);
          }
        }
      }
      ctx.lineWidth = 1;
      buckets.forEach((path, k) => {
        ctx.strokeStyle = `rgba(91,147,209,${(0.28 * (4 - k)) / 4})`;
        ctx.stroke(path);
      });
      const dim = new Path2D();
      const lit = new Path2D();
      for (const a of nodes) {
        const near = Math.hypot(pointer.x - a.x, pointer.y - a.y) < 160;
        const path = near ? lit : dim;
        const r = near ? a.r + 0.8 : a.r;
        path.moveTo(a.x + r, a.y);
        path.arc(a.x, a.y, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = "rgba(147,190,236,0.55)";
      ctx.fill(dim);
      ctx.fillStyle = "rgba(147,190,236,0.95)";
      ctx.fill(lit);
    };

    let last = 0;
    const loop = (now: number) => {
      if (!lite || now - last > 30) {
        last = now;
        draw();
      }
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    draw();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onVis = () => start();
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}

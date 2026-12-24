"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navItems, type NavId } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavId>(isHome ? "home" : "projects");
  const reduce = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const hero = document.getElementById("home");
      setPastHero(!hero || window.scrollY > hero.offsetHeight - 72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section indicator (home page only)
  useEffect(() => {
    if (!isHome) return;
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id as NavId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  // Mobile menu: lock scroll, close on Escape, keep focus inside
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const focusables = [menuButton.current, ...panel.current.querySelectorAll<HTMLElement>("a,button")].filter(
          Boolean,
        ) as HTMLElement[];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const current: NavId = isHome ? active : "projects";
  // Light-on-dark styling while the navbar sits over the dark hero
  const overDark = isHome && !pastHero && !open;

  const href = (id: NavId) => (id === "home" ? (isHome ? "#home" : "/") : isHome ? `#${id}` : `/#${id}`);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        // Over the dark hero/skills/contact sections, use the original (untinted) palette.
        overDark && "theme-base",
        overDark
          ? scrolled
            ? "border-white/10 bg-navy-950/70 backdrop-blur-xl"
            : "border-transparent bg-transparent"
          : scrolled || open
            ? "border-line bg-white/85 shadow-[0_1px_0_rgb(11_23_48/0.02)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/75"
            : "border-transparent bg-white/0",
      )}
    >
      <nav aria-label="Utama" className="container-page relative flex h-[4.5rem] items-center justify-between gap-4">
        <Logo tone={overDark ? "dark" : "light"} />

        <ul className="hidden items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
          {navItems.map((item) => {
            const isActive = current === item.id;
            return (
              <li key={item.id}>
                <Link
                  href={href(item.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative inline-flex min-h-11 items-center px-3.5 text-[0.9375rem] font-medium transition-colors",
                    overDark
                      ? isActive
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                      : isActive
                        ? "text-navy-950"
                        : "text-slate-500 hover:text-navy-950",
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className={cn("absolute inset-x-3.5 bottom-2 h-[2px] rounded-full", overDark ? "bg-steel-400" : "bg-steel-500")}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            ref={menuButton}
            type="button"
            className={cn(
              "-mr-2 grid size-11 place-items-center rounded-full transition-colors lg:hidden",
              overDark ? "text-white hover:bg-white/10" : "text-navy-950 hover:bg-cloud",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </nav>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel. */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="mobile-menu"
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto bg-white lg:hidden"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-page flex min-h-full flex-col pt-6 pb-10">
              <p className="label-mono mb-3 text-slate-500">Navigasi</p>
              <ul className="divide-y divide-line border-y border-line">
                {navItems.map((item, i) => {
                  const isActive = current === item.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={href(item.id)}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex min-h-14 items-center justify-between font-display text-2xl font-semibold tracking-tight",
                          isActive ? "text-navy-950" : "text-navy-950/60",
                        )}
                      >
                        {item.label}
                        <span className={cn("font-mono text-xs", isActive ? "text-steel-500" : "text-slate-500")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

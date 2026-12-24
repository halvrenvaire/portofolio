"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Mail } from "lucide-react";
import { navItems, type NavId } from "@/data/navigation";
import { socials } from "@/data/socials";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

const OWNER_NAME = profile.fullName;

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<NavId>(isHome ? "home" : "projects");
  const reduce = useReducedMotion();
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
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
    // Move focus into the panel once it has started opening.
    const focusTimer = setTimeout(() => closeButton.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab" && panel.current) {
        const focusables = [...panel.current.querySelectorAll<HTMLElement>("a,button")];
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
      clearTimeout(focusTimer);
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
              "group inline-flex h-10 items-center gap-3 rounded-lg border px-3.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors lg:hidden",
              overDark
                ? "border-white/25 text-white hover:border-white/60 hover:bg-white/5"
                : "border-line-strong text-navy-950 hover:border-navy-950",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Buka menu"
            onClick={() => setOpen(true)}
          >
            Menu
            <span aria-hidden className="flex w-4 flex-col gap-[3px]">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 bg-current transition-all duration-300 group-hover:w-full" />
              <span className="h-px w-full bg-current" />
            </span>
          </button>
        </div>
      </nav>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel. */}
      <AnimatePresence>
        {open && (
          <>
            {/* Dimmed, blurred page behind the menu; tapping it closes the menu */}
            <motion.div
              aria-hidden
              className="fixed inset-0 z-[65] bg-navy-950/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.6 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              ref={panel}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              className="theme-base fixed inset-x-3 top-3 z-[70] max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-2xl border border-white/10 bg-[#070d1c]/95 text-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] backdrop-blur-xl sm:inset-x-auto sm:left-1/2 sm:w-[36rem] sm:-translate-x-1/2 lg:hidden"
              initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0 round 1rem)", opacity: 0.6 }}
              animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0 round 1rem)", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0 round 1rem)", opacity: 0.6 }}
              transition={{ duration: reduce ? 0 : 0.75, ease: [0.65, 0, 0.35, 1] }}
            >
              {/* soft glow inside the panel */}
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_80%_at_50%_100%,rgb(57_118_185/0.28),transparent_70%)]" />

              <div className="relative flex items-center justify-between gap-3 p-4">
                <button
                  ref={closeButton}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    menuButton.current?.focus();
                  }}
                  className="inline-flex h-10 items-center gap-3 rounded-lg border border-white/25 px-3.5 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:border-white/60 hover:bg-white/5"
                >
                  Tutup
                  <span aria-hidden className="relative block size-3.5">
                    <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
                    <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
                  </span>
                </button>
                <Logo tone="dark" />
                <Link
                  href={href("contact")}
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 font-mono text-xs tracking-[0.14em] uppercase transition-colors hover:border-white/50"
                >
                  <Mail aria-hidden className="size-3.5" />
                  <span className="hidden min-[380px]:inline">Kontak</span>
                </Link>
              </div>

              <nav aria-label="Navigasi" className="relative px-4 pt-6 pb-10">
                <ul className="flex flex-col items-center gap-1">
                  {navItems.map((item, i) => {
                    const isActive = current === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(6px)", transition: { duration: 0.25 } }}
                        transition={{ duration: 0.7, delay: reduce ? 0 : 0.28 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          href={href(item.id)}
                          onClick={() => setOpen(false)}
                          aria-current={isActive ? "true" : undefined}
                          className={cn(
                            "group relative inline-flex min-h-12 items-center gap-3 px-2 font-display text-[clamp(1.75rem,1.4rem+2vw,2.25rem)] font-semibold tracking-[-0.02em] transition-colors",
                            isActive ? "text-white" : "text-white/55 hover:text-white",
                          )}
                        >
                          <span className={cn("font-mono text-[0.65rem] tracking-normal", isActive ? "text-steel-400" : "text-white/35")}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                className="relative mx-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 font-mono text-[0.7rem] tracking-[0.12em] uppercase"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: reduce ? 0 : 0.7 }}
              >
                <ul className="flex gap-5">
                  {socials
                    .filter((so) => so.href)
                    .map((so) => (
                      <li key={so.key}>
                        <a
                          href={so.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-1 text-white/75 transition-colors hover:text-white"
                        >
                          {so.label}
                          <ArrowUpRight aria-hidden className="size-3" />
                        </a>
                      </li>
                    ))}
                </ul>
                <span className="text-white/45">
                  © {OWNER_NAME} {new Date().getFullYear()}
                </span>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

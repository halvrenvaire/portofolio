import { ArrowRight } from "lucide-react";
import { HeroReveal } from "./HeroReveal";
import { HeroNetwork } from "./HeroNetwork";
import { HeroScanWave } from "./HeroScanWave";
import { Parallax } from "@/components/motion/ScrollMotion";
import { RoleTyper } from "./RoleTyper";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Content } from "@/components/ui/Content";
import { Reveal } from "@/components/ui/Reveal";
import { SocialLinks } from "@/components/ui/SocialLinks";

/** Verified proof points shown under the headline. */
const highlights = ["Magang Pelindo Multi Terminal", "Juara 1 MAIN Hackathon 2026", "Maritime Tech · live"];
/** Technologies used in the owner's own repositories. */
const stack = ["Amazon Bedrock", "RAG", "Python", "FastAPI", "Next.js"];
const badges = [
  { title: "Juara 1 · MAIN Hackathon 2026", sub: "AMIGA Robot Admin" },
  { title: "Maritime Tech", sub: "Live · 67 pelabuhan" },
];

export function Hero() {
  const [lead, ...rest] = profile.headline.split(" yang Membangun ");
  const tail = rest.join(" yang Membangun ");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="theme-base relative isolate -mt-[4.5rem] overflow-hidden bg-navy-950 text-white"
    >
      {/* Animated node network behind everything */}
      <HeroNetwork className="pointer-events-none absolute inset-0 -z-10 size-full" />

      {/* Photo: full-bleed on the right (desktop), on top (mobile) */}
      <div className="relative h-[62svh] min-h-[22rem] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <HeroReveal
          visual={profile.heroVisual}
          sizes="(min-width: 1024px) 58vw, 100vw"
          controlsClassName="bottom-auto top-[4.75rem] justify-end p-4 lg:top-[5.5rem] lg:p-6 lg:[&>span]:hidden"
          overlay={
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {/* blend into navy: bottom on mobile, left on desktop */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-navy-950/40 lg:bg-gradient-to-r lg:from-navy-950 lg:via-navy-950/35 lg:to-transparent" />
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 hidden h-48 bg-gradient-to-t from-navy-950 to-transparent lg:block" />
              {/* flowing wave sweep over the photo */}
              <HeroScanWave className="hero-scanwave absolute inset-0 size-full" />
            </div>
          }
        />
      </div>

      {/* Technical crosshair grid */}
      <div aria-hidden className="hero-crosshairs pointer-events-none absolute inset-0 opacity-60" />

      <div className="container-page pointer-events-none relative -mt-28 flex flex-col pb-12 lg:mt-0 lg:min-h-[100svh] lg:justify-center lg:pt-24 lg:pb-10">
        <Parallax exitOnly fade speed={160} className="pointer-events-auto max-w-[44rem]">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy-950/60 py-1.5 pr-4 pl-2 font-mono text-xs text-white/80 backdrop-blur">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-steel-400/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2.5 rounded-full bg-steel-400" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] font-semibold text-white">
              Halo, saya <Content value={profile.fullName} className="border-white/40 bg-white/10 text-white" />.
            </p>
            <RoleTyper
              roles={profile.positioning}
              className="mt-2 block min-h-[1.5em] font-mono text-sm tracking-[0.04em] text-white/75"
            />
            <h1
              id="hero-title"
              className="mt-4 font-display text-[clamp(2.25rem,1.5rem+3.1vw,4.375rem)] leading-[0.98] font-extrabold tracking-[-0.035em] uppercase"
            >
              <span className="block">{lead}</span>
              {tail && (
                <>
                  <span className="block">yang Membangun</span>
                  <span className="mt-1 block font-light tracking-[-0.03em] text-steel-400 normal-case">
                    <span className="sm:hidden">{tail}</span>
                    <span className="hidden sm:inline">{tail.replace(/-/g, "\u2011")}</span>
                  </span>
                </>
              )}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 flex items-center gap-4 font-mono text-[0.75rem] tracking-[0.12em] text-white/85 uppercase">
              <span aria-hidden className="hidden h-0.5 w-10 shrink-0 bg-steel-400 sm:block" />
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {highlights.map((h, i) => (
                  <span key={h} className="flex items-center gap-3">
                    {i > 0 && <span aria-hidden className="text-steel-400">/</span>}
                    {h}
                  </span>
                ))}
              </span>
            </p>
            <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-white/70 sm:text-lead">{profile.intro}</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="#projects" variant="light" className="w-full sm:w-auto">
                Lihat Karya Saya
                <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </ButtonLink>
              <SocialLinks tone="dark" className="mt-2 sm:mt-0 sm:ml-2" />
            </div>
          </Reveal>
        </Parallax>

        {/* Bottom row: stack + verified badges */}
        <Reveal delay={0.2} className="pointer-events-auto mt-12 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <ul aria-label="Teknologi utama" className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {stack.map((t) => (
              <li key={t} className="font-display text-lg font-bold tracking-[-0.01em] text-white/55">
                {t}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-3">
            {badges.map((b) => (
              <li key={b.title} className="rounded-xl border border-white/15 bg-navy-950/60 px-4 py-3 backdrop-blur">
                <p className="font-display text-sm font-bold text-white">{b.title}</p>
                <p className="mt-0.5 font-mono text-[0.65rem] tracking-[0.12em] text-white/55 uppercase">{b.sub}</p>
              </li>
            ))}
          </ul>
        </Reveal>

      </div>
    </section>
  );
}

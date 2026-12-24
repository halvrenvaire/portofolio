import { AngledSection } from "@/components/motion/ScrollMotion";
import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/socials";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LinkedinIcon, SocialIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  // Main call to action: connect on LinkedIn.
  const linkedin = socials.find((s) => s.key === "linkedin" && s.href);
  return (
    <AngledSection id="contact" aria-labelledby="contact-title" className="theme-base relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-steel-500/20 blur-3xl" />
      <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />
      <div className="container-page section-y relative">
        <Reveal>
          <p className="label-mono mb-6 flex items-center gap-3 text-steel-400">
            <span>06</span>
            <span aria-hidden className="h-px w-8 bg-white/25" />
            <span>Kontak</span>
          </p>
          <h2 id="contact-title" className="max-w-[16ch] text-h1 font-extrabold">
            Mari Membangun Sesuatu yang <span className="text-steel-400">Bermakna.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lead text-white/65">
            Terbuka untuk magang, kolaborasi, dan diskusi seputar AI. Hubungi saya lewat LinkedIn.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            {linkedin?.href && (
              <>
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex max-w-full items-center gap-3 font-display text-[clamp(1.25rem,0.9rem+2vw,2.5rem)] font-bold tracking-[-0.02em] break-all decoration-steel-400 decoration-2 underline-offset-8 hover:underline"
                >
                  linkedin.com/in/{linkedin.handle}
                  <ArrowUpRight aria-hidden className="size-7 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
                <div className="mt-8">
                  <ButtonLink href={linkedin.href} variant="light" className="w-full sm:w-auto">
                    <LinkedinIcon className="size-4" /> Terhubung di LinkedIn
                  </ButtonLink>
                </div>
              </>
            )}
          </div>

          <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
            {socials.map((s) => (
              <li key={s.key}>
                {s.href ? (
                  <a
                    href={s.href}
                    target={s.key === "email" ? undefined : "_blank"}
                    rel={s.key === "email" ? undefined : "noopener noreferrer"}
                    className="group flex min-h-16 items-center justify-between gap-4 py-3 transition-colors hover:text-steel-400"
                  >
                    <span className="flex items-center gap-4">
                      <SocialIcon name={s.key} className="size-5" />
                      <span>
                        <span className="block font-semibold">{s.label}</span>
                        <span className="block font-mono text-xs text-white/50">{s.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <div className="flex min-h-16 items-center gap-4 py-3 text-white/45" title="Placeholder — tambahkan tautan terverifikasi di src/data/socials.ts">
                    <SocialIcon name={s.key} className="size-5" />
                    <span>
                      <span className="block font-semibold">{s.label}</span>
                      <span className="block font-mono text-xs">{s.handle}</span>
                    </span>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </AngledSection>
  );
}

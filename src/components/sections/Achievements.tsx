import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { achievements } from "@/data/achievements";
import { Content } from "@/components/ui/Content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievementTypeLabel } from "@/lib/labels";

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-title" className="section-y">
      <div className="container-page">
        <SectionHeader
          index="05"
          label="Pencapaian"
          title={<span id="achievements-title">Penghargaan, program, dan pencapaian.</span>}
          description="Setiap entri ditautkan ke sumber verifikasi jika tersedia."
        />
        <ul className="border-t border-line">
          {achievements.map((a, i) => (
            <Reveal as="li" key={a.id} delay={i * 0.04} className="border-b border-line">
              <div className="grid gap-3 py-7 md:grid-cols-12 md:items-center md:gap-6">
                <p className="font-mono text-xs text-steel-500 md:col-span-2">
                  <Content value={a.date} />
                </p>
                <div className="flex gap-4 md:col-span-7">
                  {a.image && (
                    <div className="relative hidden aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-md border border-line sm:block">
                      <Image src={a.image.src} alt={a.image.alt} fill sizes="96px" className="object-cover" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-950">
                      <Content value={a.title} />
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      <Content value={a.issuer} />
                      {a.credentialId && (
                        <>
                          {" · ID "}
                          <Content value={a.credentialId} className="font-mono text-xs" />
                        </>
                      )}
                    </p>
                    {a.note && <p className="mt-2 text-sm text-navy-950/75">{a.note}</p>}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                  <span className="label-mono text-slate-500">{achievementTypeLabel[a.type]}</span>
                  {a.verifyUrl && (
                    <a
                      href={a.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-navy-950 hover:text-steel-500"
                    >
                      Verifikasi
                      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      <span className="sr-only">{a.title} (terbuka di tab baru)</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

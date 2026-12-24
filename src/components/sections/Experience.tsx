import { AngledSection } from "@/components/motion/ScrollMotion";
import { experiences } from "@/data/experiences";
import { Content } from "@/components/ui/Content";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";
import Image from "next/image";
import { experienceTypeLabel } from "@/lib/labels";

export function Experience() {
  return (
    <AngledSection id="experience" aria-labelledby="experience-title" className="ambient ambient-b section-y bg-cloud">
      <div className="container-page">
        <SectionHeader
          index="02"
          label="Pengalaman"
          title={<span id="experience-title">Pengalaman.</span>}
          description="Magang dan organisasi."
        />

        <ol className="relative">
          {/* timeline line */}
          <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line-strong lg:left-[calc(33.333%+7px)]" />
          {experiences.map((exp, i) => (
            <Reveal as="li" key={exp.id} delay={i * 0.05} className="relative grid gap-4 pb-14 pl-10 last:pb-0 lg:grid-cols-3 lg:gap-0 lg:pl-0">
              {/* marker */}
              <span
                aria-hidden
                className="absolute top-1.5 left-0 grid size-[15px] place-items-center rounded-full border border-steel-500 bg-cloud lg:left-[33.333%]"
              >
                <span className="size-[5px] rounded-full bg-steel-500" />
              </span>

              <div className="lg:sticky lg:top-28 lg:self-start lg:pr-12">
                <p className="font-mono text-xs tracking-wide text-steel-500">
                  <Content value={exp.period} />
                </p>
                <h3 className="mt-2 text-h3 font-bold text-navy-950">{exp.organization}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  <Content value={experienceTypeLabel[exp.type]} />
                  {exp.location && (
                    <>
                      {" · "}
                      <Content value={exp.location} />
                    </>
                  )}
                </p>
              </div>

              <div className="lg:col-span-2 lg:pl-12">
                <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 sm:p-8">
                  <p className="font-display text-lg font-bold text-navy-950">
                    <Content value={exp.position} />
                  </p>
                  {exp.division && (
                    <p className="mt-1 text-sm text-slate-500">
                      <Content value={exp.division} />
                    </p>
                  )}
                  <Content value={exp.description} as="p" className="mt-4 block leading-relaxed text-navy-950/80" />

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <List title="Tanggung jawab" items={exp.responsibilities} />
                    <List title="Kontribusi" items={exp.achievements} />
                  </div>

                  {exp.skills && exp.skills.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Keahlian yang dikembangkan">
                      {exp.skills.map((s) => (
                        <li key={s}>
                          <Tag>{s}</Tag>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.images && exp.images.length > 0 && (
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      {exp.images.map((img) => (
                        <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line">
                          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, 45vw" className="object-cover" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </AngledSection>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <p className="label-mono mb-3 text-slate-500">{title}</p>
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-sm leading-relaxed text-navy-950">
            <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-steel-500" />
            <Content value={it} />
          </li>
        ))}
      </ul>
    </div>
  );
}

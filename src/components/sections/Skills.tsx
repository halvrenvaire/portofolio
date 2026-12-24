import { AngledSection } from "@/components/motion/ScrollMotion";
import { skillGroups } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tag } from "@/components/ui/Tag";

export function Skills() {
  return (
    <AngledSection id="skills" aria-labelledby="skills-title" className="theme-base section-y relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="container-page relative">
        <SectionHeader
          tone="dark"
          index="04"
          label="Keahlian & Teknologi"
          title={<span id="skills-title">Teknologi yang saya pakai.</span>}
          description="Berdasarkan proyek yang sudah saya kerjakan."
        />
        <div className="grid overflow-hidden rounded-[var(--radius-card)] border border-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g, i) => (
            <Reveal
              key={g.id}
              delay={(i % 4) * 0.05}
              className="border-white/10 p-6 not-last:border-b sm:p-7 sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(4n)]:border-r-0 lg:[&:nth-child(n+5)]:border-b-0"
            >
              <p className="font-mono text-xs text-steel-400">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-lg font-bold">{g.title}</h3>
              <p className="mt-1 text-sm text-white/55">{g.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s.name}>
                    <Tag tone="dark">{s.name}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </AngledSection>
  );
}

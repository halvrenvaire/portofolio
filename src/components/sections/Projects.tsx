import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import { Parallax } from "@/components/motion/ScrollMotion";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="ambient ambient-b section-y">
      <div className="container-page">
        <SectionHeader
          index="03"
          label="Karya pilihan"
          title={<span id="projects-title">Proyek pilihan.</span>}
          description="Masalah, peran saya, dan hasilnya. Kontribusi pribadi dipisahkan dari kerja tim."
        />
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {projects.map((p, i) => (
            <Parallax key={p.slug} speed={i % 2 === 1 ? 110 : 40} className={cn(i % 2 === 1 && "md:mt-24")}>
              <Reveal delay={(i % 2) * 0.08}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="container-page">
        <SectionHeader
          index="03"
          label="Karya pilihan"
          title={<span id="projects-title">Proyek yang didokumentasikan sebagai studi kasus.</span>}
          description="Setiap proyek menjelaskan masalah, peran saya, arsitektur, dan pelajaran yang didapat, dengan memisahkan kontribusi pribadi dari kerja tim."
        />
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-20">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.08} className={cn(i % 2 === 1 && "md:mt-24")}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

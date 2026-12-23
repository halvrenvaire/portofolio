import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Content } from "@/components/ui/Content";
import { ProjectCover } from "./ProjectCover";
import { Tag } from "@/components/ui/Tag";
import { statusLabel } from "@/lib/labels";

export function ProjectCard({ project, index, className }: { project: Project; index: number; className?: string }) {
  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="overflow-hidden rounded-[var(--radius-media)] border border-line transition-colors duration-500 group-hover:border-navy-950/30">
        <ProjectCover
          project={project}
          className="transition-transform duration-700 ease-out-soft group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
        <span className="text-steel-500">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden className="h-px w-5 bg-line-strong" />
        <Content value={project.category} />
        <span aria-hidden>·</span>
        <Content value={project.year} />
        <span aria-hidden>·</span>
        <span>{statusLabel[project.status]}</span>
      </div>

      <h3 className="mt-3 text-h3 font-bold">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-[var(--radius-media)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-steel-500"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-[52ch] leading-relaxed text-slate-500">
        <Content value={project.summary} />
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Teknologi yang digunakan">
        {project.stack.slice(0, 6).map((t) => (
          <li key={t}>
            <Tag>{t}</Tag>
          </li>
        ))}
      </ul>

      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950">
        Lihat studi kasus
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </article>
  );
}

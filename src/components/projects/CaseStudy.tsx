import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ImageIcon } from "lucide-react";
import type { Project } from "@/lib/types";
import { getRelatedProjects, projects } from "@/data/projects";
import { Content } from "@/components/ui/Content";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectCover } from "./ProjectCover";
import { ProjectCard } from "./ProjectCard";
import { statusLabel } from "@/lib/labels";

type Section = { id: string; title: string; render: () => React.ReactNode };

export function CaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy;
  const related = getRelatedProjects(project.slug);

  const sections: Section[] = [
    { id: "overview", title: "Ringkasan", render: () => <Paragraphs items={cs.overview} /> },
    ...(cs.problem.length
      ? [{ id: "problem", title: "Latar belakang & masalah", render: () => <Bullets items={cs.problem} /> }]
      : []),
    { id: "objectives", title: "Tujuan", render: () => <Bullets items={cs.objectives} numbered /> },
    {
      id: "role",
      title: "Peran saya",
      render: () => (
        <div className="grid gap-4 sm:grid-cols-2">
          <RoleCard label="Kontribusi pribadi" items={cs.role.individual} highlight />
          {cs.role.team.length > 0 && <RoleCard label="Kontribusi tim" items={cs.role.team} />}
        </div>
      ),
    },
    ...(cs.features.length
      ? [
          {
            id: "features",
            title: "Fitur utama",
            render: () => (
              <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2">
                {cs.features.map((f, i) => (
                  <li key={f.title} className="bg-white p-6">
                    <p className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-display font-bold text-navy-950">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{f.text}</p>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    ...(cs.stackGroups.length
      ? [
          {
            id: "stack",
            title: "Teknologi yang digunakan",
            render: () => (
              <dl className="divide-y divide-line border-y border-line">
                {cs.stackGroups.map((g) => (
                  <div key={g.label} className="grid gap-3 py-4 sm:grid-cols-[9rem_1fr] sm:items-center">
                    <dt className="label-mono text-slate-500">{g.label}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {g.items.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            ),
          },
        ]
      : []),
    ...(cs.architecture.length
      ? [{ id: "architecture", title: "Arsitektur sistem", render: () => <Bullets items={cs.architecture} /> }]
      : []),
    ...(cs.process.length
      ? [
          {
            id: "process",
            title: "Proses pengembangan",
            render: () => (
              <ol className="relative space-y-6 border-l border-line-strong pl-6">
                {cs.process.map((p) => (
                  <li key={p.step} className="relative">
                    <span aria-hidden className="absolute top-1.5 -left-[1.82rem] size-2.5 rounded-full border-2 border-white bg-steel-500 ring-1 ring-steel-500" />
                    <p className="font-mono text-xs text-steel-500">{p.step}</p>
                    <p className="mt-1 leading-relaxed text-navy-950">{p.text}</p>
                  </li>
                ))}
              </ol>
            ),
          },
        ]
      : []),
    ...(cs.challenges.length
      ? [
          {
            id: "challenges",
            title: "Tantangan & solusi",
            render: () => (
              <div className="space-y-4">
                {cs.challenges.map((c) => (
                  <div key={c.challenge} className="grid overflow-hidden rounded-[var(--radius-card)] border border-line md:grid-cols-2">
                    <div className="bg-cloud p-6">
                      <p className="label-mono text-slate-500">Tantangan</p>
                      <p className="mt-2 font-display font-semibold text-navy-950">{c.challenge}</p>
                    </div>
                    <div className="bg-white p-6">
                      <p className="label-mono text-steel-500">Solusi</p>
                      <p className="mt-2 leading-relaxed text-navy-950/85">{c.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(cs.results.length || cs.learning.length
      ? [
          {
            id: "results",
            title: "Hasil & pembelajaran",
            render: () => (
              <div className="grid gap-8 sm:grid-cols-2">
                {cs.results.length > 0 && (
                  <div>
                    <p className="label-mono mb-3 text-slate-500">Hasil</p>
                    <Bullets items={cs.results} />
                  </div>
                )}
                {cs.learning.length > 0 && (
                  <div>
                    <p className="label-mono mb-3 text-slate-500">Pembelajaran</p>
                    <Bullets items={cs.learning} />
                  </div>
                )}
              </div>
            ),
          },
        ]
      : []),
    {
      id: "gallery",
      title: "Galeri",
      render: () =>
        cs.gallery.length ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {cs.gallery.map((g, i) => (
              <figure key={g.src} className={i === 0 ? "sm:col-span-2" : undefined}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] border border-line">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
                </div>
                {g.caption && <figcaption className="mt-2 text-sm text-slate-500">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        ) : (
          <div className="grid place-items-center gap-2 rounded-[var(--radius-media)] border border-dashed border-steel-500/50 bg-cloud px-6 py-14 text-center">
            <ImageIcon aria-hidden className="size-6 text-steel-500" />
            <p className="font-display font-semibold text-navy-950">Tangkapan layar segera hadir</p>
            <p className="font-mono text-xs text-slate-500">public/images/projects/{project.slug}/</p>
          </div>
        ),
    },
    {
      id: "links",
      title: "Demo & repositori",
      render: () =>
        project.links.length ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {project.links.map((l, i) => (
              <ButtonLink key={l.href} href={l.href} variant={i === 0 ? "primary" : "secondary"} className="w-full sm:w-auto">
                {l.kind === "repo" ? <GithubIcon className="size-4" /> : null}
                {l.label}
                <ArrowUpRight aria-hidden className="size-4" />
              </ButtonLink>
            ))}
          </div>
        ) : (
          <Content value="[Add live demo and repository links when available.]" as="p" />
        ),
    },
  ];

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_80%_0%,black_10%,transparent_60%)]" />
        <div className="container-page relative pt-8 pb-12 md:pt-12 md:pb-16">
          <Link
            href="/#projects"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-500 hover:text-navy-950"
          >
            <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-1" /> Semua proyek
          </Link>
          <Reveal>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-steel-500">
              <Content value={project.category} />
              <span aria-hidden className="h-px w-6 bg-line-strong" />
              <span className="text-slate-500">Studi kasus</span>
            </p>
            <h1 className="mt-4 text-h1 font-extrabold text-navy-950">{project.title}</h1>
            <p className="mt-4 max-w-3xl font-display text-[clamp(1.25rem,1.1rem+0.8vw,1.75rem)] leading-snug font-medium tracking-[-0.015em] text-navy-950/80">
              <Content value={project.tagline} />
            </p>
            <p className="mt-5 max-w-3xl text-lead text-slate-500">
              <Content value={project.summary} />
            </p>
          </Reveal>
        </div>
      </header>

      {/* Cover + metadata */}
      <div className="container-page pt-10 md:pt-14">
        <Reveal>
          <div className="overflow-hidden rounded-[1.5rem] border border-line shadow-lift">
            <ProjectCover project={project} priority sizes="(min-width: 1216px) 1136px, 100vw" />
          </div>
        </Reveal>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line md:grid-cols-4">
          <Meta term="Konteks" value={project.context} />
          <Meta term="Tim" value={project.team} />
          <Meta term="Tahun" value={project.year} />
          <Meta term="Status" value={statusLabel[project.status]} />
        </dl>
      </div>

      {/* Body */}
      <div className="container-page section-y grid gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav aria-label="Bagian studi kasus" className="sticky top-28">
            <p className="label-mono mb-4 text-slate-500">Daftar isi</p>
            <ol className="space-y-1 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-slate-500 transition-colors hover:border-steel-500 hover:text-navy-950"
                  >
                    <span className="font-mono text-xs text-steel-500/80">{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-16 md:space-y-20 lg:col-span-9">
          {sections.map((s, i) => (
            <Reveal as="section" key={s.id}>
              <div id={s.id} className="scroll-mt-28">
                <p className="font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 mb-6 text-[clamp(1.5rem,1.3rem+1vw,2.25rem)] leading-tight font-bold tracking-[-0.02em] text-navy-950">
                  {s.title}
                </h2>
                {s.render()}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-cloud">
          <div className="container-page section-y">
            <h2 id="related-title" className="mb-12 text-h2 font-bold text-navy-950">
              More projects
            </h2>
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} index={projectsIndex(p.slug)} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

function projectsIndex(slug: string) {
  return projects.findIndex((p) => p.slug === slug);
}

function Meta({ term, value }: { term: string; value: string }) {
  return (
    <div className="bg-white p-5">
      <dt className="label-mono text-slate-500">{term}</dt>
      <dd className="mt-2 font-display text-[0.95rem] font-semibold text-navy-950">
        <Content value={value} />
      </dd>
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="max-w-[68ch] space-y-4 text-[1.0625rem] leading-[1.75] text-navy-950/85">
      {items.map((p) => (
        <Content key={p} value={p} as="p" />
      ))}
    </div>
  );
}

function Bullets({ items, numbered }: { items: string[]; numbered?: boolean }) {
  return (
    <ul className="max-w-[68ch] space-y-3">
      {items.map((it, i) => (
        <li key={it} className="flex gap-4 leading-relaxed text-navy-950/85">
          {numbered ? (
            <span className="pt-0.5 font-mono text-xs text-steel-500">{String(i + 1).padStart(2, "0")}</span>
          ) : (
            <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-steel-500" />
          )}
          <Content value={it} />
        </li>
      ))}
    </ul>
  );
}

function RoleCard({ label, items, highlight }: { label: string; items: string[]; highlight?: boolean }) {
  return (
    <div className={highlight ? "rounded-[var(--radius-card)] bg-navy-950 p-6 text-white" : "rounded-[var(--radius-card)] border border-line bg-white p-6"}>
      <p className={highlight ? "label-mono text-steel-400" : "label-mono text-slate-500"}>{label}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((it) => (
          <li key={it} className={highlight ? "text-sm leading-relaxed text-white/85" : "text-sm leading-relaxed text-navy-950/85"}>
            <Content value={it} className={highlight ? "border-white/40 bg-white/5 text-white/80" : undefined} />
          </li>
        ))}
      </ul>
    </div>
  );
}

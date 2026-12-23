import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { isPlaceholder } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  const description = isPlaceholder(project.summary) ? `${project.title} — studi kasus proyek.` : project.summary;
  return {
    title: `${project.title} — Studi Kasus`,
    description,
    openGraph: { title: `${project.title} — Studi Kasus`, description, type: "article" },
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}

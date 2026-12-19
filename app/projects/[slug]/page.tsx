import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/case-study-layout";
import { getAdjacentProjects, getProjectBySlug, projects, siteMeta } from "@/lib/content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Project not found — ${siteMeta.name}`,
      description: "The requested project case study could not be found.",
    };
  }

  return {
    title: `${project.name} — ${siteMeta.name}`,
    description: project.seoDescription,
    openGraph: {
      title: `${project.name} — ${siteMeta.name}`,
      description: project.seoDescription,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <CaseStudyLayout
      project={project}
      previous={previous}
      next={next}
      totalProjects={projects.length}
    />
  );
}

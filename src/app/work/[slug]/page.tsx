import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getAdjacentProjects, getProjectBySlug } from "@/data/projects";
import { CaseStudyLayout } from "@/components/projects/CaseStudyLayout";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: project.title,
    description: project.tagline,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · Hasin Ishrak`,
      description: project.tagline,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);
  return <CaseStudyLayout project={project} prev={prev} next={next} />;
}

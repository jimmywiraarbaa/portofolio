import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS, getProjectBySlug } from '@/lib/projects';
import { PROJECT_DETAILS } from '@/lib/projectDetails';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found — Jimmy Wira Arbaa',
    };
  }

  const detail = PROJECT_DETAILS[project.slug];
  const description = detail?.overview.en || project.title;

  return {
    title: `${project.title} — Jimmy Wira Arbaa`,
    description,
    openGraph: {
      title: `${project.title} — Jimmy Wira Arbaa`,
      description,
      images: project.image ? [{ url: project.image }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}

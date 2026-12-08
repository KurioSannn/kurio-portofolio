import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS_DATA } from "@/data/projects";
import { ProjectDetail } from "@/components/ui/ProjectDetail";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Proyek Tidak Ditemukan | Kurio Studio" };
  return {
    title: `${project.title} | Kurio Studio`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetail key={project.slug} project={project} />;
}

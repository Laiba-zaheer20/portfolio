import { projects } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-8 md:px-[8%] bg-gray-50">
      <p className="text-emerald-500 text-xs font-bold tracking-[3px] uppercase mb-2">Projects</p>
      <h2 className="text-3xl font-bold text-gray-900 mb-10">What I&apos;ve Built</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

import Link from 'next/link';
import type { Project } from '@/lib/projects';

const accentMap = {
  emerald: {
    bar: 'bg-emerald-500',
    domain: 'text-emerald-600',
    link: 'text-emerald-600 hover:text-emerald-700',
  },
  blue: {
    bar: 'bg-blue-500',
    domain: 'text-blue-600',
    link: 'text-blue-600 hover:text-blue-700',
  },
  violet: {
    bar: 'bg-violet-500',
    domain: 'text-violet-600',
    link: 'text-violet-600 hover:text-violet-700',
  },
  amber: {
    bar: 'bg-amber-500',
    domain: 'text-amber-600',
    link: 'text-amber-600 hover:text-amber-700',
  },
};

export default function ProjectCard({ project }: { project: Project }) {
  const accent = accentMap[project.accentColor] ?? accentMap.emerald;

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className={`h-1.5 ${accent.bar}`} />
      <div className="p-6">
        <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${accent.domain}`}>
          {project.domain}
        </p>
        <h3 className="text-base font-bold text-gray-900 mb-2">{project.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between px-6 py-3 border-t border-gray-100">
        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View project: ${project.title}`}
          className={`text-sm font-bold transition-colors ${accent.link}`}
        >
          View Project →
        </Link>
        <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
          {project.badge}
        </span>
      </div>
    </div>
  );
}

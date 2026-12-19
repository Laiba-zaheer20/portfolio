import Link from 'next/link';

type ProjectHeaderProps = {
  title: string;
  domain: string;
  stack: string[];
  githubUrl: string | null;
  accentColor: 'emerald' | 'blue' | 'violet' | 'amber';
};

const accentMap = {
  emerald: {
    badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    button: 'bg-emerald-500 hover:bg-emerald-600 text-white',
  },
  blue: {
    badge: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    button: 'bg-blue-500 hover:bg-blue-600 text-white',
  },
  violet: {
    badge: 'bg-violet-500/20 text-violet-300 border border-violet-500/30',
    button: 'bg-violet-500 hover:bg-violet-600 text-white',
  },
  amber: {
    badge: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    button: 'bg-amber-500 hover:bg-amber-600 text-gray-900',
  },
};

export default function ProjectHeader({
  title,
  domain,
  stack,
  githubUrl,
  accentColor,
}: ProjectHeaderProps) {
  const accent = accentMap[accentColor] ?? accentMap.emerald;

  return (
    <div className="bg-gray-900 py-16 px-8 md:px-[8%]">
      <Link
        href="/#projects"
        className="text-gray-500 hover:text-gray-300 text-sm mb-8 block transition-colors"
      >
        ← Back to Projects
      </Link>
      <span
        className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 ${accent.badge}`}
      >
        {domain}
      </span>
      <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 leading-tight">
        {title}
      </h1>
      <div className="flex flex-wrap gap-2 mb-6">
        {stack.map((tech) => (
          <span
            key={tech}
            className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-xs font-medium"
          >
            {tech}
          </span>
        ))}
      </div>
      {githubUrl ? (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub repository (opens in new tab)"
          className={`inline-flex items-center gap-2 px-5 py-2 rounded-md text-sm font-semibold transition-colors ${accent.button}`}
        >
          GitHub ↗
        </a>
      ) : (
        <span className="inline-flex items-center gap-2 bg-gray-800 text-gray-500 px-5 py-2 rounded-md text-sm font-medium">
          GitHub (coming soon)
        </span>
      )}
    </div>
  );
}

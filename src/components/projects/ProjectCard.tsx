import { Link } from 'react-router-dom';
import { ArrowUpRight, GitFork, Globe, Star } from 'lucide-react';
import type { PortfolioProject } from '@/types';

const LANGUAGE_DOT: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  HTML: '#E34C26',
  CSS: '#563D7C',
  'Jupyter Notebook': '#DA5B0B',
};

export function ProjectCard({ project }: { project: PortfolioProject }) {
  const updatedLabel = new Date(project.pushedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="surface-card group flex flex-col justify-between rounded-2xl p-6 transition hover:border-strong">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {project.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted-ink"
              >
                {cat}
              </span>
            ))}
          </div>
          {project.liveUrl && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
              <Globe className="h-3 w-3" />
              Live
            </span>
          )}
        </div>

        <Link to={`/projects/${project.slug}`} className="mt-4 block">
          <h3 className="text-lg font-semibold tracking-tight text-primary-ink transition group-hover:text-electric">
            {project.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-ink">
          {project.description}
        </p>
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-ink">
          {project.language && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: LANGUAGE_DOT[project.language] ?? '#3B82F6',
                }}
              />
              {project.language}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Star className="h-3.5 w-3.5" />
            {project.stars}
          </span>
          <span className="inline-flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" />
            {project.forks}
          </span>
          <span className="ml-auto text-[11px]">Updated {updatedLabel}</span>
        </div>

        <div className="flex items-center justify-between border-t border-subtle pt-4 text-xs font-medium">
          <Link
            to={`/projects/${project.slug}`}
            className="text-electric hover:underline"
          >
            Inspect case study →
          </Link>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-ink hover:text-primary-ink"
              >
                Demo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.htmlUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-ink hover:text-primary-ink"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

import { useMemo, useState } from 'react';
import { RefreshCw, Search, SlidersHorizontal } from 'lucide-react';
import { useGitHubData } from '@/hooks/useGitHubData';
import { PROFILE } from '@/config/profile';
import type { ProjectCategory, ProjectSortOption } from '@/types';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { TaskPRCard } from '@/components/projects/TaskPRCard';
import { PageTransition } from '@/components/layout/PageTransition';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'Web Development',
  'Data Science',
  'Quantitative Research',
  'Experiments',
];

export function ProjectsPage() {
  const { data, loading, error, refresh } = useGitHubData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [sortBy, setSortBy] = useState<ProjectSortOption>('updated');
  const [includeMinimal, setIncludeMinimal] = useState(false);

  const projects = data?.projects ?? [];

  const featured = useMemo(
    () => projects.filter((p) => p.isFeatured).slice(0, 3),
    [projects]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects
      .filter((p) => (includeMinimal ? true : !p.isEmptyOrMinimal))
      .filter((p) => (category === 'All' ? true : p.categories.includes(category)))
      .filter((p) => {
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.language ?? '').toLowerCase().includes(q) ||
          p.topics.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stars - a.stars;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
      });
  }, [projects, includeMinimal, category, search, sortBy]);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-electric">
              Projects · Live GitHub Discovery
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
              Repository Explorer
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-muted-ink sm:text-base">
              Automatically synchronized with{' '}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-electric hover:underline"
              >
                github.com/{PROFILE.githubUsername}
              </a>
              . New public repositories appear automatically without manual edits.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void refresh()}
            disabled={loading}
            className="surface-card inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-primary-ink transition hover:border-strong disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh GitHub
          </button>
        </header>

        {!loading && data?.taskPRs && data.taskPRs.length > 0 && (
          <section className="mt-10">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
                Tasks F1–F5 · Live GitHub Pull Requests ({PROFILE.taskSourceRepo})
              </h2>
              <span className="font-mono text-xs text-muted-ink">
                {data.taskPRs.length} tasks synced
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.taskPRs.map((task) => (
                <TaskPRCard key={task.id} task={task} />
              ))}
            </div>
          </section>
        )}

        {!loading && featured.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted-ink">
              Featured Repositories
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard key={`feat-${project.id}`} project={project} />
              ))}
            </div>
          </section>
        )}

        <section className="surface-card mt-10 rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search repositories by name, language, topic, or description..."
                className="w-full rounded-xl border border-subtle bg-[var(--bg-primary)] py-2.5 pl-10 pr-4 text-sm text-primary-ink placeholder:text-muted-ink focus:border-electric focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs text-muted-ink">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as ProjectSortOption)}
                  className="rounded-lg border border-subtle bg-[var(--bg-primary)] px-2.5 py-1.5 font-mono text-xs text-primary-ink focus:outline-none"
                >
                  <option value="updated">Recently Updated</option>
                  <option value="stars">Most Stars</option>
                  <option value="name">Name (A–Z)</option>
                </select>
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-muted-ink">
                <input
                  type="checkbox"
                  checked={includeMinimal}
                  onChange={(e) => setIncludeMinimal(e.target.checked)}
                  className="rounded border-subtle accent-blue-500"
                />
                Include empty/profile repos
              </label>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition ${
                  category === cat
                    ? 'border-electric bg-electric text-white'
                    : 'border-subtle text-muted-ink hover:border-strong hover:text-primary-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8">
          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="surface-card h-56 animate-pulse rounded-2xl p-6" />
              ))}
            </div>
          ) : error ? (
            <div className="surface-card rounded-2xl p-8 text-center">
              <p className="text-sm text-primary-ink">{error}</p>
              <button
                type="button"
                onClick={() => void refresh()}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2 text-xs font-medium text-white"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry Sync
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-card rounded-2xl p-8 text-center text-sm text-muted-ink">
              No repositories match the current filters.
              {!includeMinimal && projects.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setIncludeMinimal(true);
                    setCategory('All');
                    setSearch('');
                  }}
                  className="ml-2 text-electric underline"
                >
                  Show all {projects.length} synced repositories
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
        </section>
      </div>
    </PageTransition>
  );
}

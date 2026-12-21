import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, GitFork, Globe, Star } from 'lucide-react';
import { fetchRepoDetails } from '@/services/github';
import { PROJECT_OVERRIDES } from '@/data/projectOverrides';
import { extractReadmeSections } from '@/utils/markdown';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { PageTransition } from '@/components/layout/PageTransition';
import type { PortfolioProject } from '@/types';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const repoName = slug ? decodeURIComponent(slug) : '';
  const [repo, setRepo] = useState<PortfolioProject | null>(null);
  const [readme, setReadme] = useState<string | null>(null);
  const [languages, setLanguages] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchRepoDetails(repoName)
      .then((res) => {
        if (!active) return;
        setRepo(res.repo);
        setReadme(res.readme);
        setLanguages(res.languages);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load repository details.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [repoName]);

  const override = PROJECT_OVERRIDES[repoName];
  const parsedReadme = readme ? extractReadmeSections(readme) : null;
  const totalBytes = Object.values(languages).reduce((sum, n) => sum + n, 0) || 1;

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-ink hover:text-primary-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {loading ? (
          <div className="surface-card mt-8 h-72 animate-pulse rounded-3xl p-8" />
        ) : error || !repo ? (
          <div className="surface-card mt-8 rounded-2xl p-8 text-sm text-muted-ink">
            {error ?? 'Repository not found.'}
          </div>
        ) : (
          <article className="mt-8 space-y-8">
            <header className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                {repo.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-xs text-electric"
                  >
                    {cat}
                  </span>
                ))}
              </div>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-primary-ink sm:text-4xl">
                {repo.name}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-muted-ink">
                {repo.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-amber-400" />
                  {repo.stars} stars
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" />
                  {repo.forks} forks
                </span>
                <span>Updated {new Date(repo.pushedAt).toLocaleDateString()}</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-4 py-2.5 text-xs font-medium text-white hover:bg-electric-deep"
                >
                  View GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-primary-ink hover:border-strong"
                  >
                    <Globe className="h-3.5 w-3.5 text-emerald-400" />
                    Live Deployment
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </header>

            {Object.keys(languages).length > 0 && (
              <section className="surface-card rounded-2xl p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-muted-ink">
                  Technologies & Language Composition
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {Object.entries(languages).map(([lang, bytes]) => (
                    <span
                      key={lang}
                      className="rounded-lg border border-subtle px-3 py-1.5 font-mono text-xs text-primary-ink"
                    >
                      {lang}{' '}
                      <span className="text-muted-ink">
                        {((bytes / totalBytes) * 100).toFixed(1)}%
                      </span>
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="grid gap-5 md:grid-cols-2">
              <div className="surface-card rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-primary-ink">Problem Statement</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  {override?.problemStatement ?? repo.description}
                </p>
              </div>
              <div className="surface-card rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-primary-ink">What Was Built</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                  {override?.whatIBuilt ??
                    (parsedReadme?.summary ||
                      `Public ${repo.language ?? 'software'} repository maintained on GitHub under @BONTHUBALAJI.`)}
                </p>
              </div>
            </section>

            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-electric">
                Repository README.md
              </h2>
              {readme ? (
                <MarkdownRenderer content={readme} />
              ) : (
                <p className="text-sm text-muted-ink">
                  No README.md file was found in the default branch of this repository yet.
                </p>
              )}
            </section>
          </article>
        )}
      </div>
    </PageTransition>
  );
}

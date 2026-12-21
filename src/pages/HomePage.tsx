import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Code2,
  Database,
  Download,
  FlaskConical,
  Github,
  Linkedin,
  LineChart,
  RefreshCw,
  Sigma,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { useGitHubData } from '@/hooks/useGitHubData';
import { RESEARCH_ITEMS } from '@/data/research';
import { loadLearningEntries } from '@/data/learning';
import { Reveal } from '@/components/common/Reveal';
import { PlaceholderBadge } from '@/components/common/PlaceholderBadge';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { TaskPRCard } from '@/components/projects/TaskPRCard';
import { PageTransition } from '@/components/layout/PageTransition';

const NeuralLatticeScene = lazy(
  () => import('@/components/three/NeuralLatticeScene')
);

const EXPLORATION_DOMAINS = [
  {
    title: 'Artificial Intelligence',
    description: 'Intelligent agents, representation learning, and reasoning architectures.',
    icon: Brain,
  },
  {
    title: 'Machine Learning',
    description: 'Optimization dynamics, generalization theory, and predictive modeling.',
    icon: Activity,
  },
  {
    title: 'Data Science',
    description: 'Exploratory analysis, statistical rigor, and clean visual storytelling.',
    icon: Database,
  },
  {
    title: 'Quantitative Research',
    description: 'Stochastic processes, alpha hypothesis testing, and mathematical models.',
    icon: LineChart,
  },
  {
    title: 'Algorithms & Data Structures',
    description: 'Graph algorithms, dynamic programming, and asymptotic problem solving.',
    icon: Sigma,
  },
  {
    title: 'Web Development',
    description: 'Modern TypeScript interfaces, interactive systems, and API architectures.',
    icon: Code2,
  },
];

export function HomePage({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { data, loading, error, refresh } = useGitHubData();
  const [resumeNotice, setResumeNotice] = useState(false);
  const learningEntries = loadLearningEntries().slice(0, 2);

  const featuredProjects = (data?.projects ?? [])
    .filter((p) => p.isFeatured)
    .slice(0, 3);
  const fallbackProjects =
    featuredProjects.length > 0
      ? featuredProjects
      : (data?.projects ?? []).filter((p) => !p.isEmptyOrMinimal).slice(0, 3);

  const handleResumeClick = () => {
    if (PROFILE.resume.isPlaceholder) {
      setResumeNotice((v) => !v);
      return;
    }
    window.open(PROFILE.resume.value, '_blank', 'noopener,noreferrer');
  };

  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-subtle">
        <Suspense fallback={null}>
          <NeuralLatticeScene />
        </Suspense>

        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
          <div className="max-w-3xl">
            {PROFILE.availability.value.active && (
              <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-subtle bg-[var(--bg-secondary)]/80 px-3.5 py-1.5 text-xs backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-primary-ink">{PROFILE.availability.value.label}</span>
                {PROFILE.availability.isPlaceholder && (
                  <PlaceholderBadge note={PROFILE.availability.placeholderNote} />
                )}
              </div>
            )}

            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric">
              {PROFILE.name} · {PROFILE.college}
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-primary-ink sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{PROFILE.headline}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-ink sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-white shadow-lg shadow-electric/25 transition hover:bg-electric-deep"
              >
                View My Projects
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/research"
                className="surface-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-primary-ink transition hover:border-strong"
              >
                <FlaskConical className="h-4 w-4 text-violetAccent" />
                Explore My Research
              </Link>

              <button
                type="button"
                onClick={handleResumeClick}
                className="surface-card inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-primary-ink transition hover:border-strong"
              >
                <Download className="h-4 w-4 text-electric" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 rounded-xl border border-subtle px-4 py-3 font-mono text-xs text-muted-ink transition hover:border-strong hover:text-primary-ink"
              >
                <Terminal className="h-4 w-4 text-electric" />
                Launch CLI
              </button>
            </div>

            {resumeNotice && PROFILE.resume.isPlaceholder && (
              <div className="mt-4 max-w-xl rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
                Resume PDF is currently configured as an editable placeholder:{' '}
                <code className="font-mono">{PROFILE.resume.placeholderNote}</code>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-muted-ink">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-ink"
              >
                <Github className="h-4 w-4" />
                github.com/{PROFILE.githubUsername}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.linkedin.value}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-primary-ink"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                {PROFILE.linkedin.isPlaceholder && (
                  <PlaceholderBadge note={PROFILE.linkedin.placeholderNote} />
                )}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* A. ABOUT ME */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="surface-card grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-electric">
                01 / About Me
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-primary-ink sm:text-3xl">
                Curiosity grounded in mathematics and code.
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted-ink sm:text-base lg:col-span-7">
              <p>{PROFILE.positioning}</p>
              <p>
                I&apos;m {PROFILE.name}, a student at{' '}
                <span className="text-primary-ink">{PROFILE.college}</span> in{' '}
                <span className="text-primary-ink">{PROFILE.location}</span> (originally from{' '}
                {PROFILE.hometown}). Currently studying{' '}
                <span className="text-primary-ink">{PROFILE.studying.join(', ')}</span> while
                exploring AI, Machine Learning, and Quantitative Research. Off the screen, I enjoy{' '}
                {PROFILE.sportsInterests.join(', ').toLowerCase()}.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-electric hover:underline"
              >
                Read my full profile & timeline
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* B. WHAT I EXPLORE */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Reveal>
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-electric">
                02 / What I Explore
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-primary-ink sm:text-3xl">
                Interdisciplinary Technical Focus
              </h2>
            </div>
            <Link to="/skills" className="hidden text-sm text-electric hover:underline sm:inline">
              View skills & constellation →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EXPLORATION_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.title}
                  className="surface-card rounded-2xl p-6 transition hover:border-strong"
                >
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-subtle bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-primary-ink">{domain.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                    {domain.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* C. FEATURED PROJECTS (LIVE GITHUB) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-electric">
                03 / Featured Projects · Tasks F1–F5
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-primary-ink sm:text-3xl">
                Live from GitHub
              </h2>
            </div>
            <Link to="/projects" className="text-sm font-medium text-electric hover:underline">
              Explore all tasks & repositories →
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-5 md:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="surface-card h-56 animate-pulse rounded-2xl p-6" />
              ))}
            </div>
          ) : error ? (
            <div className="surface-card rounded-2xl p-6 text-sm text-muted-ink">
              <p className="text-primary-ink">{error}</p>
              <button
                type="button"
                onClick={() => void refresh()}
                className="mt-3 inline-flex items-center gap-1.5 text-electric hover:underline"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry GitHub sync
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {data?.taskPRs && data.taskPRs.length > 0 && (
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-ink">
                    Tasks F1–F5 ({PROFILE.taskSourceRepo})
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {data.taskPRs.map((task) => (
                      <TaskPRCard key={task.id} task={task} />
                    ))}
                  </div>
                </div>
              )}

              {fallbackProjects.length > 0 && (
                <div>
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-ink">
                    Repositories (@{PROFILE.githubUsername})
                  </p>
                  <div className="grid gap-5 md:grid-cols-3">
                    {fallbackProjects.map((project) => (
                      <ProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Reveal>
      </section>

      {/* D. LIVE GITHUB ACTIVITY */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Reveal>
          <div className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-electric">
                  04 / GitHub Activity
                </p>
                <h2 className="mt-1 text-xl font-semibold text-primary-ink sm:text-2xl">
                  @{PROFILE.githubUsername} Telemetry
                </h2>
              </div>
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-subtle px-3 py-1.5 font-mono text-xs text-muted-ink transition hover:border-strong hover:text-primary-ink disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Sync Now
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-subtle p-4">
                    <p className="font-mono text-xs text-muted-ink">Public Repos</p>
                    <p className="mt-1 text-2xl font-semibold text-primary-ink">
                      {data?.user?.public_repos ?? data?.projects.length ?? '—'}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-subtle p-4">
                    <p className="font-mono text-xs text-muted-ink">Followers</p>
                    <p className="mt-1 text-2xl font-semibold text-primary-ink">
                      {data?.user?.followers ?? '—'}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-subtle p-4">
                  <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-ink">
                    Detected Primary Languages
                  </p>
                  {data && data.languageTotals.length > 0 ? (
                    <div className="space-y-2.5">
                      {data.languageTotals.slice(0, 5).map((item) => (
                        <div key={item.language}>
                          <div className="mb-1 flex justify-between font-mono text-xs">
                            <span className="text-primary-ink">{item.language}</span>
                            <span className="text-muted-ink">
                              {item.bytesOrRepos} repo{item.bytesOrRepos === 1 ? '' : 's'} ({item.percentage}%)
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-electric to-violetAccent"
                              style={{ width: `${item.percentage}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-ink">
                      Language statistics appear automatically once repositories with detected code are synced.
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-subtle p-4 lg:col-span-7">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-ink">
                  Recent Public Activity & Commits
                </p>
                {data && data.activity.length > 0 ? (
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {data.activity.slice(0, 5).map((item) => (
                      <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <a
                              href={item.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-medium text-primary-ink hover:text-electric"
                            >
                              {item.summary}
                            </a>
                            {item.commitMessages && item.commitMessages.length > 0 && (
                              <p className="mt-1 font-mono text-xs text-muted-ink">
                                “{item.commitMessages[0]}”
                              </p>
                            )}
                          </div>
                          <span className="shrink-0 font-mono text-[11px] text-muted-ink">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-muted-ink">
                    No recent public GitHub events returned by the events API right now.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* E. RESEARCH & LEARNING */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-electric">
                05 / Research & Learning
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-primary-ink sm:text-3xl">
                Experiments & Public Notes
              </h2>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <div className="surface-card rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-violetAccent">
                  <FlaskConical className="h-4 w-4" />
                  Research Lab
                </span>
                <Link to="/research" className="text-xs text-electric hover:underline">
                  Open Lab →
                </Link>
              </div>
              <div className="space-y-4">
                {RESEARCH_ITEMS.slice(0, 2).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/research/${item.slug}`}
                    className="block rounded-xl border border-subtle p-4 transition hover:border-strong"
                  >
                    <span className="font-mono text-[11px] text-muted-ink">
                      {item.classification} · {item.section}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-primary-ink">{item.title}</h3>
                    <p className="mt-1 text-xs text-muted-ink">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-electric">
                  <BookOpen className="h-4 w-4" />
                  Learning Journey
                </span>
                <Link to="/learning" className="text-xs text-electric hover:underline">
                  Read Journal →
                </Link>
              </div>
              <div className="space-y-4">
                {learningEntries.map((entry) => (
                  <Link
                    key={entry.slug}
                    to="/learning"
                    className="block rounded-xl border border-subtle p-4 transition hover:border-strong"
                  >
                    <span className="font-mono text-[11px] text-muted-ink">
                      {entry.date} · {entry.topic}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-primary-ink">{entry.title}</h3>
                    <p className="mt-1 text-xs text-muted-ink">{entry.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* F. CONTACT CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_65%)]"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-electric">
                06 / Collaborate
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-primary-ink sm:text-4xl">
                Have an interesting idea? Let&apos;s build something meaningful.
              </h2>
              <p className="mt-4 text-sm text-muted-ink sm:text-base">
                Open to thoughtful conversations around AI/ML engineering, quantitative research,
                open-source collaboration, and technical problem solving.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3 text-sm font-medium text-white transition hover:bg-electric-deep"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageTransition>
  );
}

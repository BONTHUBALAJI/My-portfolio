import { useState } from 'react';
import {
  BookOpen,
  Compass,
  Cpu,
  GitPullRequest,
  GraduationCap,
  Layers,
  Target,
  Trophy,
} from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { useGitHubData } from '@/hooks/useGitHubData';
import { TaskPRCard } from '@/components/projects/TaskPRCard';
import { PageTransition } from '@/components/layout/PageTransition';
import { Reveal } from '@/components/common/Reveal';

const TIMELINE_MILESTONES = [
  {
    phase: 'Origins',
    title: `${PROFILE.hometown} to ${PROFILE.location}`,
    detail: `Originally from ${PROFILE.hometown} and now living in ${PROFILE.location}, balancing software study with team sports: ${PROFILE.sportsInterests.join(', ').toLowerCase()}.`,
    tag: 'Journey',
  },
  {
    phase: 'College & Studying',
    title: PROFILE.college,
    detail: `Studying ${PROFILE.studying.join(', ')} alongside core computer science, mathematics, and AI/ML concepts.`,
    tag: 'Education',
  },
  {
    phase: 'GitHub & Tasks F1–F5',
    title: 'Open Source Contributions & Quantitative Exploration',
    detail: `Contributing Tasks F1–F5 pull requests to ${PROFILE.taskSourceRepo} while exploring optimization dynamics, stochastic processes, and machine learning.`,
    tag: 'Current Focus',
  },
];

export function AboutPage() {
  const [activePhase, setActivePhase] = useState(0);
  const { data } = useGitHubData();

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="font-mono text-xs uppercase tracking-widest text-electric">About</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-ink sm:text-lg">
              {PROFILE.positioning}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-muted-ink">
              <span className="rounded-lg border border-subtle px-2.5 py-1">
                College: <strong className="text-primary-ink">{PROFILE.college}</strong>
              </span>
              <span className="rounded-lg border border-subtle px-2.5 py-1">
                City: <strong className="text-primary-ink">{PROFILE.location}</strong>
              </span>
              <span className="rounded-lg border border-subtle px-2.5 py-1">
                Hometown: <strong className="text-primary-ink">{PROFILE.hometown}</strong>
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {PROFILE.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-subtle px-3 py-1 font-mono text-xs text-muted-ink"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="surface-card overflow-hidden rounded-2xl p-2">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <p className="px-2 py-2 font-mono text-[11px] text-muted-ink">
                {PROFILE.location} · From {PROFILE.hometown}
              </p>
            </div>
          </div>
        </header>

        {/* Interactive Timeline */}
        <Reveal className="mt-12">
          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-electric">
                  Interactive Timeline
                </p>
                <h2 className="mt-1 text-xl font-semibold text-primary-ink">
                  Academic & Technical Progression
                </h2>
              </div>
              <span className="font-mono text-xs text-muted-ink">
                {activePhase + 1} / {TIMELINE_MILESTONES.length}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {TIMELINE_MILESTONES.map((item, idx) => (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    activePhase === idx
                      ? 'border-electric bg-electric/10'
                      : 'border-subtle hover:border-strong'
                  }`}
                >
                  <span className="font-mono text-[11px] uppercase tracking-wider text-electric">
                    {item.phase}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-primary-ink">{item.tag}</p>
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-subtle bg-black/10 p-5">
              <h3 className="text-base font-semibold text-primary-ink">
                {TIMELINE_MILESTONES[activePhase].title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                {TIMELINE_MILESTONES[activePhase].detail}
              </p>
            </div>
          </section>
        </Reveal>

        {/* Core Sections */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <BookOpen className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">My Story</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                I&apos;m {PROFILE.name}, originally from {PROFILE.hometown} and currently studying
                in {PROFILE.location}. My curiosity for how mathematical ideas become interactive
                software led me to focus on {PROFILE.studying.join(', ')}, AI, and machine learning.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <GraduationCap className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Education</h2>
              </div>
              <p className="text-sm font-medium text-primary-ink">{PROFILE.college}</p>
              <p className="mt-1 text-sm text-electric">{PROFILE.education.degree}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-ink">
                Currently studying {PROFILE.studying.join(', ')}, algorithms, data structures, and
                AI/ML foundations in {PROFILE.location}.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-violetAccent">
                <Cpu className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Technical Interests</h2>
              </div>
              <ul className="space-y-2 text-sm text-muted-ink">
                <li>• Currently studying: {PROFILE.studying.join(', ')}</li>
                <li>• Artificial Intelligence & Machine Learning systems</li>
                <li>• Quantitative research & mathematical modeling</li>
                <li>• Open-source collaboration on GitHub</li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-violetAccent">
                <Trophy className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">
                  Sports & Beyond the Screen
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                Outside coding, I enjoy playing{' '}
                <span className="text-primary-ink">
                  {PROFILE.sportsInterests.join(', ').toLowerCase()}
                </span>
                . Team sports reinforce discipline, quick decision-making, and staying steady under
                pressure.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <Compass className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Learning Philosophy</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                Build steadily from fundamentals, test ideas through working code, document findings
                honestly, and collaborate openly through GitHub pull requests.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <Target className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">
                  Career Goals & Current Focus
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                <span className="inline-flex items-center gap-1 text-primary-ink">
                  <Layers className="h-3.5 w-3.5 text-electric" />
                  Focus:
                </span>{' '}
                Building fluency in {PROFILE.studying.join(', ')}, practicing DSA, and growing toward
                AI/ML engineering and quantitative research roles.
              </p>
            </section>
          </Reveal>
        </div>

        {/* Live Tasks F1–F5 from GitHub */}
        <Reveal className="mt-10">
          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <GitPullRequest className="h-4 w-4 text-electric" />
              <h2 className="text-lg font-semibold text-primary-ink">
                GitHub Tasks F1–F5 ({PROFILE.taskSourceRepo})
              </h2>
            </div>
            {data?.taskPRs && data.taskPRs.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.taskPRs.map((task) => (
                  <TaskPRCard key={task.id} task={task} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-ink">
                Syncing Tasks F1–F5 pull requests from GitHub...
              </p>
            )}
          </section>
        </Reveal>
      </div>
    </PageTransition>
  );
}

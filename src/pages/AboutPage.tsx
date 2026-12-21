import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Cpu,
  GitPullRequest,
  GraduationCap,
  Layers,
  Target,
} from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { PageTransition } from '@/components/layout/PageTransition';
import { Reveal } from '@/components/common/Reveal';

const TIMELINE_MILESTONES = [
  {
    phase: 'Origins',
    title: 'Amalapuram to Bengaluru',
    detail:
      'Originally from Amalapuram and now studying in Bengaluru, building discipline across academics, coding, and team sports like cricket, volleyball, and kabaddi.',
    tag: 'Journey',
  },
  {
    phase: 'Undergraduate Study',
    title: PROFILE.education.degree,
    detail: `${PROFILE.education.institution}. Focused on computer science fundamentals, linear algebra, probability, Python, and AI/ML foundations.`,
    tag: 'Education',
  },
  {
    phase: 'Open Source & Research',
    title: 'Public Contributions & Quantitative Exploration',
    detail:
      'Shipping open-source pull requests in Python, exploring optimization dynamics and stochastic processes, and publishing transparent study notes.',
    tag: 'Current Focus',
  },
];

export function AboutPage() {
  const [activePhase, setActivePhase] = useState(0);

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
            <div className="mt-5 flex flex-wrap gap-2">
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
                {PROFILE.location} · {PROFILE.hometown}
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
                Originally from {PROFILE.hometown} and now studying in Bengaluru, my path into
                Computer Science grew out of a curiosity for how mathematical ideas become working
                software. Exploring AI and Machine Learning pushed me to dig beneath surface APIs
                into optimization, algorithms, and disciplined empirical thinking.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <GraduationCap className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Education</h2>
              </div>
              <p className="text-sm font-medium text-primary-ink">{PROFILE.education.degree}</p>
              <p className="mt-1 text-sm text-electric">{PROFILE.education.institution}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-ink">
                Coursework and self-study centered on Python programming, HTML5/CSS, algorithms,
                data structures, linear algebra, probability, and machine learning foundations.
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
                <li>• Artificial Intelligence & Machine Learning systems</li>
                <li>• Quantitative research, stochastic modeling & mathematical finance</li>
                <li>• Algorithms, data structures & clean Python engineering</li>
                <li>• Interactive developer tools & modern web architecture</li>
              </ul>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-violetAccent">
                <Compass className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Learning Philosophy</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                Every innings starts at zero: take guard, play each ball with focus, build small
                reproducible experiments, document findings honestly, and iterate in public through
                GitHub repositories and pull requests.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <Target className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Career Goals</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                Contribute to high-rigor engineering and research environments across AI/ML
                engineering, quantitative research, and developer infrastructure—working on problems
                where mathematical depth and clean software execution reinforce each other.
              </p>
            </section>
          </Reveal>

          <Reveal delay={0.05}>
            <section className="surface-card h-full rounded-2xl p-6">
              <div className="mb-3 flex items-center gap-2 text-electric">
                <Layers className="h-4 w-4" />
                <h2 className="text-base font-semibold text-primary-ink">Current Focus</h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-ink">
                Strengthening DSA problem-solving in Python, building web applications with
                JavaScript/TypeScript, studying statistical learning and quantitative finance, and
                contributing to open-source repositories.
              </p>
            </section>
          </Reveal>
        </div>

        {/* Verified Open Source Pull Requests */}
        <Reveal className="mt-10">
          <section className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <GitPullRequest className="h-4 w-4 text-electric" />
              <h2 className="text-lg font-semibold text-primary-ink">
                Open Source Contributions (`nst-org/steam-bell-92-python-mini-project`)
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PROFILE.openSourcePullRequests.map((item) => (
                <a
                  key={item.pr}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-subtle p-4 transition hover:border-strong"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-electric">
                    <span>
                      Task {item.task} · PR #{item.pr}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <h3 className="mt-1.5 text-sm font-semibold text-primary-ink">{item.title}</h3>
                  <p className="mt-1 text-xs text-muted-ink">{item.description}</p>
                </a>
              ))}
            </div>
          </section>
        </Reveal>
      </div>
    </PageTransition>
  );
}

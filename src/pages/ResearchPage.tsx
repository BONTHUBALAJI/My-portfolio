import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FlaskConical, Info, LineChart } from 'lucide-react';
import { RESEARCH_ITEMS, RESEARCH_SECTIONS } from '@/data/research';
import type { ResearchSection } from '@/types';
import { ResearchVisualizer } from '@/components/research/ResearchVisualizer';
import { PageTransition } from '@/components/layout/PageTransition';

export function ResearchPage() {
  const [selectedSection, setSelectedSection] = useState<'All' | ResearchSection>('All');
  const [activeModel, setActiveModel] = useState<
    'gradient-descent' | 'brownian-alpha' | 'bias-variance'
  >('brownian-alpha');

  const items =
    selectedSection === 'All'
      ? RESEARCH_ITEMS
      : RESEARCH_ITEMS.filter((item) => item.section === selectedSection);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violetAccent">
            Research Lab
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
            Explorations, Models & Study Notes
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
            A structured workspace for AI/ML experiments, quantitative finance mathematics, and
            technical investigations. Every entry below is explicitly tagged to distinguish personal
            experiments and study notes from peer-reviewed publications.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-subtle bg-[var(--bg-secondary)] px-3.5 py-2 text-xs text-muted-ink">
            <Info className="h-4 w-4 shrink-0 text-electric" />
            <span>
              Authenticity notice: these are self-directed student experiments and mathematical
              notes, not claimed peer-reviewed publications.
            </span>
          </div>
        </header>

        {/* Interactive Visualization Dashboard */}
        <section className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-electric">
                <LineChart className="h-4 w-4" />
                Quantitative & ML Lab Workbench
              </div>
              <h2 className="mt-2 text-xl font-semibold text-primary-ink">
                Interactive Mathematical Models
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-ink">
                Inspect synthetic stochastic dynamics, gradient descent curvature oscillation, and
                bias-variance regularization directly in the browser.
              </p>
            </div>

            <div className="mt-6 space-y-2">
              {[
                {
                  id: 'brownian-alpha' as const,
                  label: 'Quant: Mean Reversion & Diffusion Noise',
                },
                {
                  id: 'gradient-descent' as const,
                  label: 'ML: Momentum Curvature Dynamics',
                },
                {
                  id: 'bias-variance' as const,
                  label: 'Theory: Regularization & Generalization',
                },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveModel(m.id)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition ${
                    activeModel === m.id
                      ? 'border-electric bg-electric/10 text-electric'
                      : 'border-subtle text-muted-ink hover:border-strong hover:text-primary-ink'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ResearchVisualizer model={activeModel} />
          </div>
        </section>

        {/* Section Filter */}
        <section className="mt-12">
          <div className="flex flex-wrap gap-2">
            {(['All', ...RESEARCH_SECTIONS] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSelectedSection(sec)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                  selectedSection === sec
                    ? 'border-violetAccent bg-violetAccent text-white'
                    : 'border-subtle text-muted-ink hover:border-strong hover:text-primary-ink'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/research/${item.slug}`}
                className="surface-card group flex flex-col justify-between rounded-2xl p-6 transition hover:border-strong"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-violetAccent">
                      <FlaskConical className="h-3.5 w-3.5" />
                      {item.section}
                    </span>
                    <span className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-[10px] text-muted-ink">
                      {item.classification}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-primary-ink transition group-hover:text-electric">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-ink">{item.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-electric">
                    Open note
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

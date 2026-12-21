import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, FlaskConical } from 'lucide-react';
import { RESEARCH_ITEMS } from '@/data/research';
import { ResearchVisualizer } from '@/components/research/ResearchVisualizer';
import { PageTransition } from '@/components/layout/PageTransition';

export function ResearchDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const item = RESEARCH_ITEMS.find((r) => r.slug === slug);

  if (!item) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-lg font-semibold text-primary-ink">Research note not found.</p>
          <Link to="/research" className="mt-4 inline-block text-sm text-electric underline">
            Return to Research Lab
          </Link>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <Link
          to="/research"
          className="inline-flex items-center gap-1.5 text-sm text-muted-ink hover:text-primary-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Research Lab
        </Link>

        <article className="mt-8 space-y-8">
          <header className="surface-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-violetAccent">
                <FlaskConical className="h-3.5 w-3.5" />
                {item.section}
              </span>
              <span className="text-muted-ink">·</span>
              <span className="rounded-full border border-subtle px-2.5 py-0.5 text-[11px] text-primary-ink">
                {item.classification}
              </span>
              <span className="text-muted-ink">· {item.date}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-primary-ink sm:text-4xl">
              {item.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-ink">{item.summary}</p>
          </header>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
              Research Question
            </h2>
            <p className="mt-2 text-base font-medium leading-relaxed text-primary-ink">
              {item.researchQuestion}
            </p>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
              Background
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-ink">{item.background}</p>
          </section>

          {item.interactiveModel && (
            <section>
              <ResearchVisualizer model={item.interactiveModel} />
            </section>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            <section className="surface-card rounded-2xl p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
                Methodology
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-ink">
                {item.methodology.map((step, i) => (
                  <li key={i}>• {step}</li>
                ))}
              </ul>
            </section>

            <section className="surface-card rounded-2xl p-6">
              <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
                Experiments
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-ink">
                {item.experiments.map((exp, i) => (
                  <li key={i}>• {exp}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
              Findings & Observations
            </h2>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-ink">
              {item.findings.map((finding, i) => (
                <li key={i}>• {finding}</li>
              ))}
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-electric">
              References
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-ink">
              {item.references.map((ref, i) => (
                <li key={i}>
                  {ref.url ? (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-electric hover:underline"
                    >
                      {ref.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span>{ref.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </PageTransition>
  );
}

import { useMemo, useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { LEARNING_TOPICS, loadLearningEntries } from '@/data/learning';
import type { LearningTopic } from '@/types';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { PageTransition } from '@/components/layout/PageTransition';

export function LearningPage() {
  const entries = useMemo(() => loadLearningEntries(), []);
  const [topic, setTopic] = useState<LearningTopic>('All');
  const [query, setQuery] = useState('');
  const [activeSlug, setActiveSlug] = useState<string>(entries[0]?.slug ?? '');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries
      .filter((e) => (topic === 'All' ? true : e.topic === topic))
      .filter((e) => {
        if (!q) return true;
        return (
          e.title.toLowerCase().includes(q) ||
          e.summary.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q))
        );
      });
  }, [entries, topic, query]);

  const activeEntry =
    filtered.find((e) => e.slug === activeSlug) ?? filtered[0] ?? null;

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-electric">
            Learning Journey
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
            Public Engineering & Study Journal
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
            Weekly notes across DSA practice, AI/ML concepts, mathematics, programming
            experiments, and open-source contributions. Powered directly by Markdown files in{' '}
            <code className="font-mono text-xs text-electric">src/content/learning/*.md</code>.
          </p>
        </header>

        <div className="surface-card mt-8 rounded-2xl p-4 sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-ink" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter notes by keyword or tag..."
              className="w-full rounded-xl border border-subtle bg-[var(--bg-primary)] py-2.5 pl-10 pr-4 text-sm text-primary-ink placeholder:text-muted-ink focus:border-electric focus:outline-none"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {LEARNING_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition ${
                  topic === t
                    ? 'border-electric bg-electric text-white'
                    : 'border-subtle text-muted-ink hover:border-strong hover:text-primary-ink'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <aside className="space-y-3 lg:col-span-5">
            {filtered.length === 0 ? (
              <div className="surface-card rounded-2xl p-6 text-sm text-muted-ink">
                No journal entries match this filter yet.
              </div>
            ) : (
              filtered.map((entry) => (
                <button
                  key={entry.slug}
                  type="button"
                  onClick={() => setActiveSlug(entry.slug)}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    activeEntry?.slug === entry.slug
                      ? 'border-electric bg-electric/10'
                      : 'surface-card hover:border-strong'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-ink">
                    <span className="text-electric">{entry.topic}</span>
                    <span>{entry.date}</span>
                  </div>
                  <h2 className="mt-2 text-base font-semibold text-primary-ink">{entry.title}</h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">{entry.summary}</p>
                </button>
              ))
            )}
          </aside>

          <main className="lg:col-span-7">
            {activeEntry ? (
              <article className="surface-card rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-ink">
                  <BookOpen className="h-4 w-4 text-electric" />
                  <span>{activeEntry.topic}</span>
                  <span>·</span>
                  <span>{activeEntry.date}</span>
                </div>
                <h2 className="mt-3 text-2xl font-semibold text-primary-ink">
                  {activeEntry.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeEntry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-[11px] text-muted-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 border-t border-subtle pt-6">
                  <MarkdownRenderer content={activeEntry.content} />
                </div>
              </article>
            ) : null}
          </main>
        </div>
      </div>
    </PageTransition>
  );
}

import { useState } from 'react';
import { SKILL_CATEGORIES } from '@/data/skills';
import { TechConstellation } from '@/components/interactive/TechConstellation';
import { PageTransition } from '@/components/layout/PageTransition';
import { Reveal } from '@/components/common/Reveal';

export function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories =
    selectedCategory === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === selectedCategory);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-electric">
            Technical Skills
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-primary-ink sm:text-5xl">
            Capabilities & Stack Map
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
            Structured across programming languages, developer tools, AI/data foundations, and
            research communication—focused on real domains and context rather than arbitrary
            percentages.
          </p>
        </header>

        <Reveal className="mt-10">
          <TechConstellation />
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2">
          {['All', ...SKILL_CATEGORIES.map((c) => c.title)].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelectedCategory(tab)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                selectedCategory === tab
                  ? 'border-electric bg-electric text-white'
                  : 'border-subtle text-muted-ink hover:border-strong hover:text-primary-ink'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-8">
          {categories.map((cat) => (
            <section key={cat.title} className="surface-card rounded-3xl p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-primary-ink">{cat.title}</h2>
                <p className="mt-1 text-sm text-muted-ink">{cat.subtitle}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {cat.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-subtle bg-black/10 p-5 transition hover:border-strong"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-primary-ink">{skill.name}</h3>
                      <span className="rounded-full border border-subtle px-2.5 py-0.5 font-mono text-[10px] text-electric">
                        {skill.relatedDomain}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-ink">{skill.focus}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

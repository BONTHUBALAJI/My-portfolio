import type { LearningEntry, LearningTopic } from '@/types';
import { parseFrontmatterMarkdown } from '@/utils/markdown';

const markdownModules = import.meta.glob('../content/learning/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const LEARNING_TOPICS: LearningTopic[] = [
  'All',
  'Current Focus',
  'Weekly Progress',
  'Programming Experiments',
  'DSA Practice',
  'AI/ML Concepts',
  'Mathematics',
  'Open Source',
  'Technical Notes',
];

export function loadLearningEntries(): LearningEntry[] {
  const entries: LearningEntry[] = Object.entries(markdownModules).map(([path, raw]) => {
    const filename = path.split('/').pop()?.replace(/\.md$/, '') ?? 'entry';
    const { frontmatter, body } = parseFrontmatterMarkdown(raw);

    const title = typeof frontmatter.title === 'string' ? frontmatter.title : filename;
    const date = typeof frontmatter.date === 'string' ? frontmatter.date : '2026-12-01';
    const topicRaw = typeof frontmatter.topic === 'string' ? frontmatter.topic : 'Technical Notes';
    const summary = typeof frontmatter.summary === 'string' ? frontmatter.summary : body.slice(0, 160);
    const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags : [];

    return {
      slug: filename,
      title,
      date,
      topic: topicRaw as LearningEntry['topic'],
      tags,
      summary,
      content: body,
    };
  });

  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

import type { SkillItem } from '@/types';

export const SKILL_CATEGORIES: {
  title: SkillItem['category'];
  subtitle: string;
  items: SkillItem[];
}[] = [
  {
    title: 'Programming',
    subtitle: 'Core languages used across software engineering, scripting, and web interfaces.',
    items: [
      {
        name: 'Python',
        category: 'Programming',
        focus: 'Primary language for AI/ML experiments, data pipelines, and algorithmic problem solving.',
        relatedDomain: 'AI, ML & Quantitative Modeling',
      },
      {
        name: 'HTML',
        category: 'Programming',
        focus: 'Semantic document architecture and accessible web structure.',
        relatedDomain: 'Web Interfaces',
      },
      {
        name: 'CSS',
        category: 'Programming',
        focus: 'Responsive layouts, custom design tokens, and modern visual systems.',
        relatedDomain: 'UI Engineering',
      },
      {
        name: 'JavaScript',
        category: 'Programming',
        focus: 'Interactive client-side logic, browser APIs, and dynamic UI behavior.',
        relatedDomain: 'Interactive Web Apps',
      },
    ],
  },
  {
    title: 'Developer Tools',
    subtitle: 'Everyday tooling for version control, collaboration, and engineering workflows.',
    items: [
      {
        name: 'Git',
        category: 'Developer Tools',
        focus: 'Branching workflows, commit hygiene, and reproducible change tracking.',
        relatedDomain: 'Version Control',
      },
      {
        name: 'GitHub',
        category: 'Developer Tools',
        focus: 'Open-source collaboration, pull requests, repository hosting, and Pages deployments.',
        relatedDomain: 'Collaboration & Shipping',
      },
      {
        name: 'VS Code',
        category: 'Developer Tools',
        focus: 'Primary development environment for Python, TypeScript, and research notebooks.',
        relatedDomain: 'Engineering Environment',
      },
    ],
  },
  {
    title: 'AI and Data',
    subtitle: 'Foundational domains of study in B.Tech CSE (AI & ML) and personal exploration.',
    items: [
      {
        name: 'Artificial Intelligence',
        category: 'AI and Data',
        focus: 'Search, reasoning, intelligent agents, and modern neural architectures.',
        relatedDomain: 'Core Specialization',
      },
      {
        name: 'Machine Learning',
        category: 'AI and Data',
        focus: 'Supervised and unsupervised learning, generalization, and optimization.',
        relatedDomain: 'Predictive Modeling',
      },
      {
        name: 'Data Analysis',
        category: 'AI and Data',
        focus: 'Exploratory analysis, statistical summaries, and hypothesis validation.',
        relatedDomain: 'Empirical Inquiry',
      },
      {
        name: 'Data Science',
        category: 'AI and Data',
        focus: 'End-to-end workflows from raw data cleaning to interpretable visualizations.',
        relatedDomain: 'Applied Analytics',
      },
    ],
  },
  {
    title: 'Other',
    subtitle: 'Communication, synthesis, and multimedia capabilities that support technical work.',
    items: [
      {
        name: 'Technical Documentation',
        category: 'Other',
        focus: 'Clear READMEs, architecture notes, and structured mathematical write-ups.',
        relatedDomain: 'Knowledge Sharing',
      },
      {
        name: 'Research',
        category: 'Other',
        focus: 'Literature review, systematic experimentation, and structured note-taking.',
        relatedDomain: 'Inquiry & Synthesis',
      },
      {
        name: 'Presentations',
        category: 'Other',
        focus: 'Communicating technical concepts and findings cleanly to diverse audiences.',
        relatedDomain: 'Technical Communication',
      },
      {
        name: 'Video Editing',
        category: 'Other',
        focus: 'Visual storytelling, project walkthroughs, and concise technical demos.',
        relatedDomain: 'Media & Demos',
      },
    ],
  },
];

export interface ConstellationNode {
  id: string;
  label: string;
  group: 'core' | 'programming' | 'ai' | 'tools' | 'communication';
  x: number;
  y: number;
  description: string;
}

export const CONSTELLATION_NODES: ConstellationNode[] = [
  { id: 'center', label: 'AI & Engineering', group: 'core', x: 50, y: 50, description: 'B.Tech CSE (AI & ML) synthesis hub' },
  { id: 'python', label: 'Python', group: 'programming', x: 26, y: 34, description: 'Algorithmic & ML experimentation' },
  { id: 'ml', label: 'Machine Learning', group: 'ai', x: 35, y: 18, description: 'Optimization & predictive modeling' },
  { id: 'ai', label: 'Artificial Intelligence', group: 'ai', x: 64, y: 19, description: 'Search, reasoning & neural systems' },
  { id: 'data', label: 'Data Science', group: 'ai', x: 76, y: 36, description: 'Data analysis & empirical inquiry' },
  { id: 'js', label: 'JavaScript', group: 'programming', x: 24, y: 66, description: 'Interactive browser experiences' },
  { id: 'web', label: 'HTML / CSS', group: 'programming', x: 14, y: 50, description: 'Semantic & responsive interfaces' },
  { id: 'git', label: 'Git & GitHub', group: 'tools', x: 73, y: 67, description: 'Open-source versioning & workflows' },
  { id: 'vscode', label: 'VS Code', group: 'tools', x: 58, y: 81, description: 'Primary engineering workspace' },
  { id: 'research', label: 'Research & Docs', group: 'communication', x: 40, y: 80, description: 'Technical documentation & inquiry' },
];

export const CONSTELLATION_EDGES: [string, string][] = [
  ['center', 'python'],
  ['center', 'ml'],
  ['center', 'ai'],
  ['center', 'data'],
  ['center', 'js'],
  ['center', 'git'],
  ['center', 'research'],
  ['python', 'ml'],
  ['python', 'data'],
  ['ml', 'ai'],
  ['ai', 'data'],
  ['js', 'web'],
  ['python', 'git'],
  ['git', 'vscode'],
  ['research', 'vscode'],
];

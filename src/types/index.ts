export type ProjectCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Python'
  | 'Web Development'
  | 'Data Science'
  | 'Quantitative Research'
  | 'Experiments';

export type ProjectSortOption = 'updated' | 'stars' | 'name';

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  location: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  size: number;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  language: string | null;
  topics?: string[];
  has_pages: boolean;
  archived: boolean;
  default_branch: string;
  open_issues_count: number;
}

export interface PortfolioProject {
  id: number;
  slug: string;
  name: string;
  description: string;
  htmlUrl: string;
  liveUrl: string | null;
  language: string | null;
  languages: Record<string, number>;
  topics: string[];
  categories: Exclude<ProjectCategory, 'All'>[];
  stars: number;
  forks: number;
  size: number;
  isFork: boolean;
  isArchived: boolean;
  isEmptyOrMinimal: boolean;
  isFeatured: boolean;
  updatedAt: string;
  pushedAt: string;
  createdAt: string;
  defaultBranch: string;
}

export interface GitHubTaskPR {
  id: number;
  number: number;
  taskCode: string;
  title: string;
  body: string;
  state: string;
  mergedAt: string | null;
  htmlUrl: string;
  repoFullName: string;
  updatedAt: string;
  createdAt: string;
}

export interface GitHubActivityItem {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
  summary: string;
  commitMessages?: string[];
}

export interface GitHubRateLimitInfo {
  remaining: number | null;
  limit: number | null;
  resetAt: number | null;
  fromCache: boolean;
  lastSyncedAt: number;
}

export interface ProjectOverride {
  problemStatement?: string;
  whatIBuilt?: string;
  keyFeatures?: string[];
  challenges?: string[];
  learnings?: string[];
  categories?: Exclude<ProjectCategory, 'All'>[];
  featured?: boolean;
}

export type ResearchSection =
  | 'AI Research'
  | 'Machine Learning Experiments'
  | 'Quantitative Finance'
  | 'Mathematical Explorations'
  | 'Technical Investigations'
  | 'Research Papers and Notes';

export interface ResearchItem {
  slug: string;
  title: string;
  section: ResearchSection;
  classification: 'Personal Experiment' | 'Study Note' | 'Technical Investigation';
  summary: string;
  date: string;
  tags: string[];
  researchQuestion: string;
  background: string;
  methodology: string[];
  experiments: string[];
  findings: string[];
  references: { label: string; url?: string }[];
  githubRepoName?: string;
  interactiveModel?: 'gradient-descent' | 'brownian-alpha' | 'bias-variance';
}

export type LearningTopic =
  | 'All'
  | 'Current Focus'
  | 'Weekly Progress'
  | 'Programming Experiments'
  | 'DSA Practice'
  | 'AI/ML Concepts'
  | 'Mathematics'
  | 'Open Source'
  | 'Technical Notes';

export interface LearningEntry {
  slug: string;
  title: string;
  date: string;
  topic: Exclude<LearningTopic, 'All'>;
  tags: string[];
  summary: string;
  content: string;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Developer Tools' | 'AI and Data' | 'Other';
  focus: string;
  relatedDomain: string;
}

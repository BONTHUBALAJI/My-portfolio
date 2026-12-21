import { PROFILE } from '@/config/profile';
import { PROJECT_OVERRIDES } from '@/data/projectOverrides';
import type {
  GitHubActivityItem,
  GitHubRateLimitInfo,
  GitHubRepoRaw,
  GitHubTaskPR,
  GitHubUserProfile,
  PortfolioProject,
  ProjectCategory,
} from '@/types';

const API_BASE = 'https://api.github.com';
const CACHE_TTL_MS = 5 * 60 * 1000;
const STORAGE_PREFIX = 'bb_portfolio_gh_v2';

interface CachedEntry<T> {
  timestamp: number;
  data: T;
  rateLimit?: GitHubRateLimitInfo;
}

export interface GitHubSyncBundle {
  user: GitHubUserProfile | null;
  projects: PortfolioProject[];
  taskPRs: GitHubTaskPR[];
  activity: GitHubActivityItem[];
  languageTotals: { language: string; bytesOrRepos: number; percentage: number }[];
  rateLimit: GitHubRateLimitInfo;
}

function buildHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = import.meta.env.VITE_GITHUB_TOKEN;
  if (token && typeof token === 'string' && token.trim().length > 0) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

function readCache<T>(key: string): CachedEntry<T> | null {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}:${key}`);
    if (!raw) return null;
    return JSON.parse(raw) as CachedEntry<T>;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, entry: CachedEntry<T>): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}:${key}`, JSON.stringify(entry));
  } catch {
    // Ignore storage quota errors
  }
}

function parseRateLimit(res: Response, fromCache = false): GitHubRateLimitInfo {
  const remainingRaw = res.headers.get('x-ratelimit-remaining');
  const limitRaw = res.headers.get('x-ratelimit-limit');
  const resetRaw = res.headers.get('x-ratelimit-reset');
  return {
    remaining: remainingRaw ? Number(remainingRaw) : null,
    limit: limitRaw ? Number(limitRaw) : null,
    resetAt: resetRaw ? Number(resetRaw) * 1000 : null,
    fromCache,
    lastSyncedAt: Date.now(),
  };
}

function detectCategories(repo: GitHubRepoRaw): Exclude<ProjectCategory, 'All'>[] {
  const override = PROJECT_OVERRIDES[repo.name];
  if (override?.categories?.length) {
    return override.categories;
  }

  const text = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')} ${repo.language ?? ''}`.toLowerCase();
  const categories = new Set<Exclude<ProjectCategory, 'All'>>();

  if (/\b(ai|agent|llm|gpt|transformer|neural|nlp|vision|rag)\b/.test(text)) {
    categories.add('Artificial Intelligence');
  }
  if (/\b(ml|machine-learning|scikit|pytorch|tensorflow|keras|model|regression|classification|clustering)\b/.test(text)) {
    categories.add('Machine Learning');
  }
  if (/\b(quant|alpha|finance|trading|portfolio|sharpe|backtest|stochastic|volatility|risk)\b/.test(text)) {
    categories.add('Quantitative Research');
  }
  if (/\b(data|pandas|numpy|analysis|analytics|visualization|eda|jupyter|notebook|dataset)\b/.test(text) || repo.language === 'Jupyter Notebook') {
    categories.add('Data Science');
  }
  if (repo.language === 'Python' || /\bpython\b/.test(text)) {
    categories.add('Python');
  }
  if (
    ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vue', 'Svelte'].includes(repo.language ?? '') ||
    /\b(react|vite|next|tailwind|web|frontend|portfolio|html|css|js)\b/.test(text)
  ) {
    categories.add('Web Development');
  }

  if (categories.size === 0) {
    categories.add('Experiments');
  }

  return Array.from(categories);
}

function resolveDeploymentUrl(repo: GitHubRepoRaw, username: string): string | null {
  if (repo.homepage && repo.homepage.trim().length > 0) {
    const trimmed = repo.homepage.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  }
  if (repo.has_pages) {
    if (repo.name.toLowerCase() === `${username.toLowerCase()}.github.io`) {
      return `https://${username}.github.io`;
    }
    return `https://${username}.github.io/${repo.name}`;
  }
  return null;
}

export function transformRepo(repo: GitHubRepoRaw, username: string): PortfolioProject {
  const override = PROJECT_OVERRIDES[repo.name];
  const hasDescription = Boolean(repo.description && repo.description.trim().length > 0);
  const isProfileReadmeRepo = repo.name.toLowerCase() === username.toLowerCase();
  const isEmptyOrMinimal =
    repo.archived ||
    repo.size <= 1 ||
    isProfileReadmeRepo ||
    (!hasDescription && !repo.language && repo.stargazers_count === 0);

  const isFeatured =
    override?.featured !== undefined
      ? override.featured
      : !isEmptyOrMinimal && !repo.fork && (hasDescription || repo.stargazers_count > 0 || Boolean(repo.language));

  return {
    id: repo.id,
    slug: encodeURIComponent(repo.name),
    name: repo.name,
    description:
      repo.description?.trim() ||
      'Public repository synced from GitHub. View repository README and source code for implementation details.',
    htmlUrl: repo.html_url,
    liveUrl: resolveDeploymentUrl(repo, username),
    language: repo.language,
    languages: repo.language ? { [repo.language]: 1 } : {},
    topics: repo.topics ?? [],
    categories: detectCategories(repo),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    size: repo.size,
    isFork: repo.fork,
    isArchived: repo.archived,
    isEmptyOrMinimal,
    isFeatured,
    updatedAt: repo.updated_at,
    pushedAt: repo.pushed_at,
    createdAt: repo.created_at,
    defaultBranch: repo.default_branch,
  };
}

function extractTaskPRs(
  rawPulls: Record<string, unknown>[],
  username: string,
  repoFullName: string
): GitHubTaskPR[] {
  const lowerUser = username.toLowerCase();
  const items: GitHubTaskPR[] = [];

  for (const pr of rawPulls) {
    const userObj = pr.user as { login?: string } | undefined;
    if (!userObj?.login || userObj.login.toLowerCase() !== lowerUser) continue;

    const title = String(pr.title ?? '');
    const body = String(pr.body ?? '');
    const match = `${title} ${body}`.match(/\b(F[1-5])(?:-\d+)?\b/i);
    if (!match) continue;

    items.push({
      id: Number(pr.id ?? 0),
      number: Number(pr.number ?? 0),
      taskCode: match[1].toUpperCase(),
      title,
      body: body.trim(),
      state: String(pr.state ?? 'open'),
      mergedAt: pr.merged_at ? String(pr.merged_at) : null,
      htmlUrl: String(pr.html_url ?? ''),
      repoFullName,
      updatedAt: String(pr.updated_at ?? ''),
      createdAt: String(pr.created_at ?? ''),
    });
  }

  return items.sort((a, b) => a.taskCode.localeCompare(b.taskCode));
}

function summarizeEvent(event: Record<string, unknown>): GitHubActivityItem | null {
  const id = String(event.id ?? '');
  const type = String(event.type ?? 'Event');
  const createdAt = String(event.created_at ?? new Date().toISOString());
  const repoObj = event.repo as { name?: string } | undefined;
  const repoName = repoObj?.name ?? PROFILE.githubUsername;
  const repoUrl = `https://github.com/${repoName}`;
  const payload = (event.payload as Record<string, unknown>) ?? {};

  if (type === 'PushEvent') {
    const commits = Array.isArray(payload.commits)
      ? (payload.commits as { message?: string }[])
          .map((c) => c.message?.split('\n')[0] ?? '')
          .filter(Boolean)
      : [];
    const count = commits.length || Number(payload.size ?? 1);
    return {
      id,
      type: 'Push',
      repoName,
      repoUrl,
      createdAt,
      summary: `Pushed ${count} commit${count === 1 ? '' : 's'} to ${repoName}`,
      commitMessages: commits.slice(0, 3),
    };
  }

  if (type === 'CreateEvent') {
    const refType = String(payload.ref_type ?? 'repository');
    const ref = payload.ref ? ` (${String(payload.ref)})` : '';
    return {
      id,
      type: 'Create',
      repoName,
      repoUrl,
      createdAt,
      summary: `Created ${refType}${ref} in ${repoName}`,
    };
  }

  if (type === 'PullRequestEvent') {
    const action = String(payload.action ?? 'updated');
    return {
      id,
      type: 'Pull Request',
      repoName,
      repoUrl,
      createdAt,
      summary: `${action.charAt(0).toUpperCase() + action.slice(1)} pull request in ${repoName}`,
    };
  }

  if (type === 'IssuesEvent') {
    const action = String(payload.action ?? 'updated');
    return {
      id,
      type: 'Issue',
      repoName,
      repoUrl,
      createdAt,
      summary: `${action.charAt(0).toUpperCase() + action.slice(1)} issue in ${repoName}`,
    };
  }

  if (type === 'WatchEvent') {
    return {
      id,
      type: 'Star',
      repoName,
      repoUrl,
      createdAt,
      summary: `Starred ${repoName}`,
    };
  }

  return {
    id,
    type: type.replace(/Event$/, ''),
    repoName,
    repoUrl,
    createdAt,
    summary: `${type.replace(/Event$/, '')} activity on ${repoName}`,
  };
}

function computeLanguageBreakdown(projects: PortfolioProject[]) {
  const counts = new Map<string, number>();
  for (const p of projects) {
    if (!p.language) continue;
    counts.set(p.language, (counts.get(p.language) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0) || 1;
  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      bytesOrRepos: count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.bytesOrRepos - a.bytesOrRepos);
}

export async function fetchGitHubSyncBundle(
  forceRefresh = false,
  username = PROFILE.githubUsername
): Promise<GitHubSyncBundle> {
  const cacheKey = `bundle:${username.toLowerCase()}`;
  const cached = readCache<GitHubSyncBundle>(cacheKey);

  if (!forceRefresh && cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return {
      ...cached.data,
      rateLimit: {
        ...cached.data.rateLimit,
        fromCache: true,
      },
    };
  }

  const headers = buildHeaders();
  const taskRepo = PROFILE.taskSourceRepo;

  try {
    const [userRes, reposRes, eventsRes, pullsRes] = await Promise.all([
      fetch(`${API_BASE}/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `${API_BASE}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner`,
        { headers }
      ),
      fetch(`${API_BASE}/users/${encodeURIComponent(username)}/events/public?per_page=20`, {
        headers,
      }),
      fetch(
        `${API_BASE}/repos/${taskRepo}/pulls?state=all&per_page=100`,
        { headers }
      ),
    ]);

    if (reposRes.status === 403 || reposRes.status === 429) {
      const rateLimit = parseRateLimit(reposRes);
      if (cached) {
        return {
          ...cached.data,
          rateLimit: { ...rateLimit, fromCache: true },
        };
      }
      throw new Error(
        'GitHub API rate limit reached for unauthenticated requests. Please retry shortly or configure VITE_GITHUB_TOKEN.'
      );
    }

    if (!reposRes.ok) {
      if (reposRes.status === 404) {
        throw new Error(`GitHub user "${username}" was not found.`);
      }
      throw new Error(`GitHub API responded with status ${reposRes.status}.`);
    }

    const user: GitHubUserProfile | null = userRes.ok ? await userRes.json() : null;
    const rawRepos: GitHubRepoRaw[] = await reposRes.json();
    const rawEvents: Record<string, unknown>[] = eventsRes.ok ? await eventsRes.json() : [];
    const rawPulls: Record<string, unknown>[] = pullsRes.ok ? await pullsRes.json() : [];

    const projects = rawRepos
      .map((r) => transformRepo(r, username))
      .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

    const taskPRs = extractTaskPRs(rawPulls, username, taskRepo);

    const activity = rawEvents
      .map(summarizeEvent)
      .filter((item): item is GitHubActivityItem => item !== null)
      .slice(0, 10);

    const rateLimit = parseRateLimit(reposRes, false);
    const bundle: GitHubSyncBundle = {
      user,
      projects,
      taskPRs,
      activity,
      languageTotals: computeLanguageBreakdown(projects),
      rateLimit,
    };

    writeCache(cacheKey, { timestamp: Date.now(), data: bundle, rateLimit });
    return bundle;
  } catch (error) {
    if (cached) {
      return {
        ...cached.data,
        rateLimit: {
          ...cached.data.rateLimit,
          fromCache: true,
        },
      };
    }
    throw error;
  }
}

export async function fetchRepoDetails(
  repoName: string,
  username = PROFILE.githubUsername
): Promise<{
  repo: PortfolioProject;
  readme: string | null;
  languages: Record<string, number>;
}> {
  const cacheKey = `repo:${username.toLowerCase()}:${repoName.toLowerCase()}`;
  const cached = readCache<{
    repo: PortfolioProject;
    readme: string | null;
    languages: Record<string, number>;
  }>(cacheKey);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached.data;
  }

  const headers = buildHeaders();
  const [repoRes, langRes, readmeRes] = await Promise.all([
    fetch(`${API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}`, {
      headers,
    }),
    fetch(
      `${API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/languages`,
      { headers }
    ),
    fetch(
      `${API_BASE}/repos/${encodeURIComponent(username)}/${encodeURIComponent(repoName)}/readme`,
      {
        headers: {
          ...headers,
          Accept: 'application/vnd.github.raw+json',
        },
      }
    ),
  ]);

  if (!repoRes.ok) {
    if (cached) return cached.data;
    throw new Error(`Could not load repository "${repoName}" (${repoRes.status}).`);
  }

  const rawRepo: GitHubRepoRaw = await repoRes.json();
  const languages: Record<string, number> = langRes.ok ? await langRes.json() : {};
  const readme: string | null = readmeRes.ok ? await readmeRes.text() : null;
  const repo = transformRepo(rawRepo, username);
  repo.languages = Object.keys(languages).length > 0 ? languages : repo.languages;

  const result = { repo, readme, languages };
  writeCache(cacheKey, { timestamp: Date.now(), data: result });
  return result;
}

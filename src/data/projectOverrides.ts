import type { ProjectOverride } from '@/types';

/**
 * Optional per-repository editorial overrides keyed by exact GitHub repository name.
 * All projects are discovered dynamically from https://api.github.com/users/BONTHUBALAJI/repos.
 */
export const PROJECT_OVERRIDES: Record<string, ProjectOverride> = {};

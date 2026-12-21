import { ArrowUpRight, GitPullRequest } from 'lucide-react';
import type { GitHubTaskPR } from '@/types';

export function TaskPRCard({ task }: { task: GitHubTaskPR }) {
  const statusLabel = task.mergedAt ? 'merged' : task.state;
  const statusStyle = task.mergedAt
    ? 'bg-violetAccent/15 text-violetAccent border-violetAccent/30'
    : task.state === 'open'
    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
    : 'bg-white/10 text-muted-ink border-subtle';

  return (
    <a
      href={task.htmlUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition hover:border-strong"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-electric">
            <GitPullRequest className="h-3.5 w-3.5" />
            Task {task.taskCode} · PR #{task.number}
          </span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase ${statusStyle}`}
          >
            {statusLabel}
          </span>
        </div>

        <h3 className="mt-3 text-base font-semibold tracking-tight text-primary-ink transition group-hover:text-electric">
          {task.title}
        </h3>

        {task.body && (
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-ink">
            {task.body.replace(/[#*`]/g, '')}
          </p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-subtle pt-3 font-mono text-[11px] text-muted-ink">
        <span>{task.repoFullName}</span>
        <span className="inline-flex items-center gap-1 text-electric">
          View PR
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  );
}

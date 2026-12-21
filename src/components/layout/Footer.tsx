import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { useGitHubData } from '@/hooks/useGitHubData';

export function Footer({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { data } = useGitHubData();

  return (
    <footer className="border-t border-subtle pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-electric">
              {PROFILE.name}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-ink">
              {PROFILE.positioning}
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-ink">
              <MapPin className="h-3.5 w-3.5 text-electric" />
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-primary-ink">Explore</p>
              <ul className="space-y-1.5 text-muted-ink">
                <li>
                  <Link to="/about" className="hover:text-primary-ink">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-primary-ink">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link to="/research" className="hover:text-primary-ink">
                    Research Lab
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-wider text-primary-ink">Connect</p>
              <ul className="space-y-1.5 text-muted-ink">
                <li>
                  <Link to="/skills" className="hover:text-primary-ink">
                    Skills
                  </Link>
                </li>
                <li>
                  <Link to="/learning" className="hover:text-primary-ink">
                    Learning Journey
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-primary-ink">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-subtle px-3 py-1.5 text-xs font-medium text-primary-ink transition hover:border-strong"
              >
                <Github className="h-3.5 w-3.5" />
                @{PROFILE.githubUsername}
                <ArrowUpRight className="h-3 w-3 text-muted-ink" />
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-subtle px-3 py-1.5 font-mono text-xs text-muted-ink transition hover:border-strong hover:text-primary-ink"
              >
                <Terminal className="h-3.5 w-3.5 text-electric" />
                Terminal
              </button>
            </div>
            <p className="font-mono text-[11px] text-muted-ink">
              {data
                ? `GitHub sync: ${data.projects.length} public repositories (${data.rateLimit.fromCache ? 'cached' : 'live'})`
                : 'GitHub REST API integration active'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { PROFILE } from '@/config/profile';
import { useGitHubData } from '@/hooks/useGitHubData';
import { useTheme } from '@/hooks/useTheme';
import { SKILL_CATEGORIES } from '@/data/skills';
import { RESEARCH_ITEMS } from '@/data/research';

interface TerminalLine {
  id: number;
  kind: 'input' | 'output' | 'error';
  text: string;
}

const WELCOME_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: 'output',
    text: `${PROFILE.name} Portfolio CLI — type "help" to list commands.`,
  },
];

export function InteractiveTerminal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME_LINES);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { data } = useGitHubData();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  if (!open) return null;

  const append = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: Date.now() + idx })),
    ]);
  };

  const handleCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    append([{ kind: 'input', text: `> ${trimmed}` }]);

    switch (cmd) {
      case 'help':
        append([
          {
            kind: 'output',
            text: [
              'Available portfolio commands:',
              '  about       — Profile, education, and positioning',
              '  projects    — Live repositories synced from GitHub',
              '  skills      — Technical skill domains',
              '  github      — GitHub profile & sync status',
              '  research    — Research Lab investigations & notes',
              '  contact     — Contact channels & location',
              '  theme       — Toggle dark/light theme',
              '  goto <page> — Navigate (home, about, projects, research, skills, learning, contact)',
              '  clear       — Clear terminal output',
            ].join('\n'),
          },
        ]);
        break;

      case 'about':
        append([
          {
            kind: 'output',
            text: [
              `Name:       ${PROFILE.name}`,
              `College:    ${PROFILE.college}`,
              `Studying:   ${PROFILE.studying.join(', ')}`,
              `City:       ${PROFILE.location} (Hometown: ${PROFILE.hometown})`,
              `Sports:     ${PROFILE.sportsInterests.join(', ')}`,
              `Focus:      ${PROFILE.positioning}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'projects': {
        if (!data) {
          append([{ kind: 'output', text: 'GitHub data is still syncing...' }]);
        } else {
          const taskLines = data.taskPRs.map(
            (t) => `  • [${t.taskCode} PR #${t.number}] ${t.title} (${t.state})`
          );
          const repoLines = data.projects
            .slice(0, 6)
            .map(
              (p) =>
                `  • ${p.name} [${p.language ?? 'Text'}] ★${p.stars} — ${p.description.slice(0, 64)}`
            );
          append([
            {
              kind: 'output',
              text: [
                taskLines.length > 0 ? `Tasks F1–F5 (${PROFILE.taskSourceRepo}):\n${taskLines.join('\n')}` : '',
                `Public GitHub Repositories (${data.projects.length} total):\n${repoLines.join('\n')}`,
                'Tip: run "goto projects" to open the explorer.',
              ]
                .filter(Boolean)
                .join('\n\n'),
            },
          ]);
        }
        break;
      }

      case 'skills': {
        const formatted = SKILL_CATEGORIES.map(
          (cat) => `  ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
        ).join('\n');
        append([{ kind: 'output', text: formatted }]);
        break;
      }

      case 'github':
        append([
          {
            kind: 'output',
            text: [
              `GitHub:       ${PROFILE.githubUrl}`,
              `Username:     @${PROFILE.githubUsername}`,
              `Synced Repos: ${data ? data.projects.length : 'loading...'}`,
              `Rate Limit:   ${
                data?.rateLimit.remaining !== null && data?.rateLimit.remaining !== undefined
                  ? `${data.rateLimit.remaining}/${data.rateLimit.limit}`
                  : 'public'
              }`,
            ].join('\n'),
          },
        ]);
        break;

      case 'research': {
        const notes = RESEARCH_ITEMS.map(
          (r) => `  • [${r.classification}] ${r.title} (${r.section})`
        ).join('\n');
        append([
          {
            kind: 'output',
            text: `Research Lab Explorations:\n${notes}\nTip: run "goto research" to explore interactive models.`,
          },
        ]);
        break;
      }

      case 'contact':
        append([
          {
            kind: 'output',
            text: [
              `Location: ${PROFILE.location}`,
              `Email:    ${PROFILE.email.value}`,
              `GitHub:   ${PROFILE.githubUrl}`,
              `LinkedIn: ${
                PROFILE.linkedin.isPlaceholder
                  ? 'Editable placeholder in src/config/profile.ts'
                  : PROFILE.linkedin.value
              }`,
            ].join('\n'),
          },
        ]);
        break;

      case 'theme':
        toggleTheme();
        append([
          {
            kind: 'output',
            text: `Switched theme to ${theme === 'dark' ? 'light' : 'dark'} mode.`,
          },
        ]);
        break;

      case 'goto': {
        const target = args[0] ?? '';
        const routeMap: Record<string, string> = {
          home: '/',
          about: '/about',
          projects: '/projects',
          research: '/research',
          skills: '/skills',
          learning: '/learning',
          journal: '/learning',
          contact: '/contact',
        };
        if (routeMap[target]) {
          navigate(routeMap[target]);
          onClose();
        } else {
          append([
            {
              kind: 'error',
              text: `Unknown route "${target}". Try: home, about, projects, research, skills, learning, contact.`,
            },
          ]);
        }
        break;
      }

      case 'clear':
        setLines(WELCOME_LINES);
        break;

      default:
        append([
          {
            kind: 'error',
            text: `Command not recognized: "${cmd}". Type "help" for available portfolio commands.`,
          },
        ]);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Interactive Command Terminal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-strong bg-[#0B0E14] text-[#F5F5F7] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
            <TerminalIcon className="h-4 w-4 text-electric" />
            <span>balaji-bonthu — portfolio-cli</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded-md p-1 text-ink-muted hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="h-80 overflow-y-auto p-4 font-mono text-xs leading-relaxed"
        >
          {lines.map((line) => (
            <pre
              key={line.id}
              className={`mb-2 whitespace-pre-wrap break-words ${
                line.kind === 'input'
                  ? 'text-electric-bright'
                  : line.kind === 'error'
                  ? 'text-rose-400'
                  : 'text-[#D1D5DB]'
              }`}
            >
              {line.text}
            </pre>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="flex items-center gap-2 border-t border-white/10 bg-black/30 px-4 py-3 font-mono text-xs"
        >
          <span className="text-electric">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, about, projects, github, skills, research, clear)..."
            className="w-full bg-transparent text-white placeholder:text-ink-muted focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  BookOpen,
  Cpu,
  FlaskConical,
  FolderGit2,
  Home,
  Mail,
  Menu,
  Moon,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { PROFILE } from '@/config/profile';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'About', icon: User },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/research', label: 'Research', icon: FlaskConical },
  { to: '/skills', label: 'Skills', icon: Cpu },
  { to: '/learning', label: 'Journal', icon: BookOpen },
  { to: '/contact', label: 'Contact', icon: Mail },
];

export function Navbar({ onOpenTerminal }: { onOpenTerminal: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-subtle bg-[var(--bg-primary)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-primary-ink"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-subtle bg-gradient-to-br from-electric/20 to-violetAccent/20 font-mono text-xs font-bold text-primary-ink">
              BB
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-electric/15 text-electric'
                      : 'text-muted-ink hover:bg-white/5 hover:text-primary-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open interactive command terminal"
              className="inline-flex items-center gap-1.5 rounded-lg border border-subtle px-2.5 py-1.5 font-mono text-xs text-muted-ink transition hover:border-strong hover:text-primary-ink"
            >
              <Terminal className="h-3.5 w-3.5 text-electric" />
              <span className="hidden sm:inline">CLI</span>
              <kbd className="hidden rounded bg-white/5 px-1 text-[10px] lg:inline">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle text-muted-ink transition hover:border-strong hover:text-primary-ink"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-subtle text-muted-ink md:hidden"
            >
              {mobileDrawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileDrawerOpen && (
          <nav
            aria-label="Mobile drawer navigation"
            className="border-t border-subtle bg-[var(--bg-secondary)] px-4 py-3 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileDrawerOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'border-electric/40 bg-electric/10 text-electric'
                          : 'border-subtle text-muted-ink'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <nav
        aria-label="Mobile quick dock"
        className="fixed bottom-3 left-3 right-3 z-40 flex items-center justify-around rounded-2xl border border-subtle bg-[var(--bg-secondary)]/90 px-2 py-2 shadow-2xl backdrop-blur-xl md:hidden"
      >
        {[NAV_ITEMS[0], NAV_ITEMS[2], NAV_ITEMS[3], NAV_ITEMS[5], NAV_ITEMS[6]].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[11px] font-medium transition ${
                  isActive ? 'text-electric' : 'text-muted-ink'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}

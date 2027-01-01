import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, Download, Github, Layers, Linkedin, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const { isDark, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      {
        id: 'nav-work',
        label: 'Go to Selected Work',
        group: 'Navigation',
        icon: ArrowRight,
        run: () => {
          document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-capabilities',
        label: 'Go to Capabilities',
        group: 'Navigation',
        icon: ArrowRight,
        run: () => {
          document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'nav-about',
        label: 'Go to About & GitHub',
        group: 'Navigation',
        icon: ArrowRight,
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        label: `Inspect ${project.title} Case Study`,
        group: 'Projects',
        icon: Layers,
        run: () => onSelectProject(project),
      })),
      {
        id: 'download-cv',
        label: 'Download CV (PDF)',
        group: 'Actions',
        icon: Download,
        run: () => window.open(PROFILE.cvUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'toggle-theme',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Preferences',
        icon: isDark ? Sun : Moon,
        run: () => toggleTheme(),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile',
        group: 'External',
        icon: Github,
        run: () => window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'External',
        icon: Linkedin,
        run: () => window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ],
    [isDark, onSelectProject, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] p-4 bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface-dark shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 dark:border-white/10">
          <Search size={16} className="text-zinc-400 shrink-0" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search commands
          </label>
          <input
            id="command-palette-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or jump to a section..."
            className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
              No matching command found.
            </li>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const active = idx === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      item.run();
                      onClose();
                    }}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-lg flex items-center justify-between gap-3 text-left text-sm transition-colors ${
                      active
                        ? 'bg-cobalt text-white'
                        : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-elevated-dark'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={15} aria-hidden="true" />
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-white/80' : 'text-zinc-400'
                      }`}
                    >
                      {item.group}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}

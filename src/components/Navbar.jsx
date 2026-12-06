import { useEffect, useState } from 'react';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onOpenPalette }) {
  const { isDark, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-alabaster/85 dark:bg-obsidian/85 backdrop-blur-md border-b border-zinc-200/80 dark:border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100 hover:text-cobalt dark:hover:text-cobalt-bright transition-colors"
        >
          {PROFILE.monogram}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark text-xs font-mono text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
          >
            <Command size={14} aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-colors"
          >
            {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark text-zinc-700 dark:text-zinc-300"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-white/10 bg-alabaster dark:bg-obsidian px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-cobalt dark:hover:text-cobalt-bright transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="min-h-[44px] flex items-center gap-2 text-left text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-cobalt dark:hover:text-cobalt-bright transition-colors"
            >
              <Command size={16} aria-hidden="true" />
              <span>Command Palette</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

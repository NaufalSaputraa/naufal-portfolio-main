import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowDown, Check, Copy, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.links.email;
    }
  };

  const dossierRows = [
    { label: 'Education', value: `${PROFILE.degree}, UNNES` },
    { label: 'Location', value: PROFILE.location },
    { label: 'Primary Focus', value: 'Mobile & Desktop Systems' },
    { label: 'Security Interest', value: PROFILE.secondaryRole },
    { label: 'Flagships', value: 'Nocturne, Sakuin' },
  ];

  return (
    <section id="top" className="pt-14 pb-20 md:pt-24 md:pb-28 border-b border-zinc-200 dark:border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {PROFILE.degree} / {PROFILE.university}
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.05]">
            {PROFILE.name}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl">
            Software Engineer focused on native-grade mobile and desktop applications, paired with a
            strong interest in cyber security and local-first privacy.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#work"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobalt-bright text-white text-sm font-semibold transition-colors"
            >
              <span>View Selected Work</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-surface-dark text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-white/30 text-sm font-medium transition-colors"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-500" aria-hidden="true" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <Copy size={16} aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naufal Saputra on GitHub"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
            >
              <Github size={18} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Naufal Saputra on LinkedIn"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 transition-colors"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          </div>
        </Motion.div>

        <Motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          aria-label="Engineering dossier"
          className="lg:col-span-5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark p-6"
        >
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-white/10">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Engineering Dossier
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Open for Internships
            </span>
          </div>

          <dl className="divide-y divide-zinc-100 dark:divide-white/5">
            {dossierRows.map((row) => (
              <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <dt className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{row.label}</dt>
                <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-100 sm:text-right">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Motion.aside>
      </div>
    </section>
  );
}

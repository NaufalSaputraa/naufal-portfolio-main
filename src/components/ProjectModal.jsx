import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [shotIndex, setShotIndex] = useState(0);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasShots = project.screenshots && project.screenshots.length > 0;
  const activeShot = hasShots ? project.screenshots[shotIndex] || project.screenshots[0] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface-dark p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-white/10">
          <div>
            <p className="font-mono text-xs text-cobalt dark:text-cobalt-bright uppercase tracking-wider">
              {project.index} / {project.platform}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mt-1"
            >
              {project.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Engineering Context
            </h4>
            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.problemSolved}
            </p>
          </div>

          {hasShots && activeShot && (
            <div className="space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Device Screenshots
              </h4>
              <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian p-4 flex flex-col items-center gap-4">
                <div className="w-full max-w-[240px] rounded-[24px] border-4 border-zinc-800 dark:border-zinc-700 overflow-hidden aspect-[9/19.5]">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width="240"
                    height="520"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setShotIndex(idx)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                        idx === shotIndex
                          ? 'bg-cobalt text-white'
                          : 'bg-white dark:bg-elevated-dark border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Architecture Breakdown
            </h4>
            <dl className="divide-y divide-zinc-200 dark:divide-white/10 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian px-4">
              {project.architectureSpecs.map((spec) => (
                <div key={spec.layer} className="py-3 sm:grid sm:grid-cols-3 sm:gap-4">
                  <dt className="font-mono text-xs font-medium text-cobalt dark:text-cobalt-bright">
                    {spec.layer}
                  </dt>
                  <dd className="text-sm text-zinc-700 dark:text-zinc-300 sm:col-span-2 mt-1 sm:mt-0">
                    {spec.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-2">
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian font-mono text-xs text-zinc-700 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-zinc-200 dark:border-white/10 flex flex-wrap gap-3">
          <a
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobalt-bright text-white text-sm font-semibold transition-colors"
          >
            <Github size={16} aria-hidden="true" />
            <span>View Repository</span>
          </a>

          {project.links.releases && (
            <a
              href={project.links.releases}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-800 dark:text-zinc-200 text-sm font-medium hover:border-zinc-400 dark:hover:border-white/30 transition-colors"
            >
              <span>{project.links.releaseLabel}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

function ArchitecturePanel({ project }) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark p-6">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-white/10">
        <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          System Architecture
        </span>
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {project.stack.slice(0, 2).join(' + ')}
        </span>
      </div>

      <dl className="divide-y divide-zinc-100 dark:divide-white/5">
        {project.architectureSpecs.map((spec) => (
          <div key={spec.layer} className="py-3.5 space-y-1">
            <dt className="font-mono text-xs font-medium text-cobalt dark:text-cobalt-bright">
              {spec.layer}
            </dt>
            <dd className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {spec.detail}
            </dd>
          </div>
        ))}
      </dl>

    </div>
  );
}

function WidePreviewPanel({ project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeShot = project.screenshots[activeIndex] || project.screenshots[0];

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark overflow-hidden">
      <img
        src={activeShot.src}
        alt={activeShot.alt}
        width="1280"
        height="720"
        loading="lazy"
        className="w-full aspect-video object-cover object-top bg-zinc-950"
      />
      {project.screenshots.length > 1 && (
        <div className="flex flex-wrap gap-2 px-5 pt-4" role="tablist" aria-label={`${project.title} screenshots`}>
          {project.screenshots.map((shot, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-cobalt text-white'
                    : 'bg-zinc-100 dark:bg-elevated-dark text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {shot.label}
              </button>
            );
          })}
        </div>
      )}
      <dl className="px-5 py-4 grid sm:grid-cols-2 gap-x-6">
        {project.architectureSpecs.map((spec) => (
          <div key={spec.layer} className="py-2 space-y-0.5">
            <dt className="font-mono text-xs font-medium text-cobalt dark:text-cobalt-bright">
              {spec.layer}
            </dt>
            <dd className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {spec.detail}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function GalleryPanel({ project }) {
  const { isDark } = useTheme();
  const [manualIndex, setManualIndex] = useState(null);
  const activeIndex = manualIndex ?? (isDark ? 0 : 1);

  const activeShot = project.screenshots[activeIndex] || project.screenshots[0];

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark p-5 sm:p-6 flex flex-col items-center gap-5">
      <div className="w-full max-w-[260px] rounded-[28px] border-4 border-zinc-800 dark:border-zinc-700 bg-zinc-950 p-1.5 shadow-lg">
        <div className="overflow-hidden rounded-[22px] aspect-[9/19.5] bg-zinc-900">
          <img
            src={activeShot.src}
            alt={activeShot.alt}
            width="260"
            height="563"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label={`${project.title} app screenshots`}>
        {project.screenshots.map((shot, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={shot.src}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setManualIndex(idx)}
              className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                selected
                  ? 'bg-cobalt text-white'
                  : 'bg-zinc-100 dark:bg-elevated-dark text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {shot.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  return (
    <section id="work" className="py-20 md:py-28 border-b border-zinc-200 dark:border-white/10 scroll-mt-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cobalt dark:text-cobalt-bright mb-2">
            Selected Work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Flagship Engineering Projects
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm">
          Four shipped builds: local-first mobile finance, a tested knowledge workspace, a native Windows companion, and a desktop overlay.
        </p>
      </div>

      <div className="space-y-20">
        {PROJECTS.map((project, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <Motion.article
              key={project.id}
              initial={false}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-2' : ''}`}>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="text-cobalt dark:text-cobalt-bright font-semibold">{project.index}</span>
                  <span>/</span>
                  <span>{project.platform}</span>
                  <span>/</span>
                  <span>{project.status}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                    {project.title}
                  </h3>
                  <p className="text-base font-medium text-zinc-600 dark:text-zinc-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {project.summary}
                </p>

                <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cobalt dark:bg-cobalt-bright shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark font-mono text-xs text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white text-sm font-semibold transition-colors"
                  >
                    <Layers size={16} aria-hidden="true" />
                    <span>
                      {project.screenshots.length > 0 ? 'Case Study & Gallery' : 'Architecture Details'}
                    </span>
                  </button>

                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg border border-zinc-300 dark:border-white/15 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/30 text-sm font-medium transition-colors"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>Source Code</span>
                  </a>

                  {project.links.releases && (
                    <a
                      href={project.links.releases}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:text-cobalt dark:hover:text-cobalt-bright text-sm font-medium transition-colors"
                    >
                      <span>{project.links.releaseLabel}</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                {project.previewType === 'phone' ? (
                  <GalleryPanel project={project} />
                ) : project.screenshots.length > 0 ? (
                  <WidePreviewPanel project={project} />
                ) : (
                  <ArchitecturePanel project={project} />
                )}
              </div>
            </Motion.article>
          );
        })}
      </div>
    </section>
  );
}

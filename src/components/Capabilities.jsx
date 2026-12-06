import { CAPABILITIES } from '../data/portfolio';

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="py-20 md:py-24 border-b border-zinc-200 dark:border-white/10 scroll-mt-20"
    >
      <div className="mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-cobalt dark:text-cobalt-bright mb-2">
          Capabilities
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Engineering Stack &amp; Focus
        </h2>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-white/10 border-t border-b border-zinc-200 dark:border-white/10">
        {CAPABILITIES.map((cap) => (
          <div
            key={cap.index}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            <div className="md:col-span-4 flex items-baseline gap-3">
              <span className="font-mono text-xs text-cobalt dark:text-cobalt-bright font-semibold">
                {cap.index}
              </span>
              <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                {cap.domain}
              </h3>
            </div>

            <p className="md:col-span-5 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {cap.summary}
            </p>

            <div className="md:col-span-3 flex flex-wrap md:justify-end gap-1.5">
              {cap.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-md border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark font-mono text-xs text-zinc-700 dark:text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

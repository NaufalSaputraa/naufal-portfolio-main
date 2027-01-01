import { ArrowUpRight, Github, MapPin } from 'lucide-react';
import { PROFILE, PROOF_METRICS } from '../data/portfolio';

// Static by design. This card used to fetch the GitHub API from every
// visitor's browser, which hit unauthenticated rate limits and showed
// recruiters an error message. Proof metrics live in the data file and
// are verified against GitHub when they change.
export default function AboutGithub() {
  return (
    <section
      id="about"
      className="py-20 md:py-24 border-b border-zinc-200 dark:border-white/10 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-cobalt dark:text-cobalt-bright">
            About
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Local-first engineering, from systems to mobile.
          </h2>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>
              I am an Informatics Engineering student at Universitas Negeri Semarang (UNNES) who
              learns best by shipping complete software. My focus is building fast, local-first
              desktop, mobile, and web tools where performance and user privacy are treated as
              core architecture requirements.
            </p>
            <p>
              Alongside product engineering in Rust, Flutter, and React, I explore applied
              security and cryptography, from OS keyring credential isolation and encrypted local
              storage to custom AES S-box optimization, plus explainable AI for network intrusion
              detection. Outside code, strategy games keep my analytical thinking sharp.
            </p>
            <p>
              Beyond code, I serve in DPM KM UNNES (the student representative council) under
              the Development Department, coordinating logistics and cross-division programs —
              the teamwork and stakeholder side of engineering that solo projects do not teach.
            </p>
            <p>
              I am available from {PROFILE.availableFrom} for a 3–6 month, fully on-site
              software engineering internship in Semarang, Solo, Yogyakarta, or Jakarta.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <figure className="overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10">
            <img
              src={PROFILE.photoUrl}
              alt={`Portrait of ${PROFILE.name}`}
              width="704"
              height="880"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover object-[50%_18%]"
            />
          </figure>
          <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-200 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Github size={15} aria-hidden="true" />
                <span>GitHub & Proof</span>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-cobalt dark:text-cobalt-bright hover:underline"
              >
                <span>@{PROFILE.githubUsername}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-center gap-4 mb-5">
              <img
                src={PROFILE.photoUrl}
                alt={`Portrait of ${PROFILE.name}`}
                width="64"
                height="64"
                loading="lazy"
                className="w-16 h-16 rounded-full border border-zinc-200 dark:border-white/10 object-cover object-[50%_18%] shrink-0"
              />
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                  {PROFILE.name}
                </h3>
                <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  @{PROFILE.githubUsername}
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-3">
              {PROOF_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian p-3.5"
                >
                  <dd className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                    {metric.value}
                  </dd>
                  <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Github, MapPin, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function AboutGithub() {
  const [githubData, setGithubData] = useState(null);
  const [status, setStatus] = useState('loading');

  const fetchProfile = useCallback(async () => {
    setStatus('loading');
    try {
      const res = await fetch(`https://api.github.com/users/${PROFILE.githubUsername}`);
      if (!res.ok) {
        throw new Error(`GitHub API returned ${res.status}`);
      }
      const json = await res.json();
      setGithubData(json);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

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
            Security-minded engineering, from systems to mobile.
          </h2>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
            <p>
              I am an Informatics Engineering student at Universitas Negeri Semarang (UNNES) who
              learns best by shipping complete software. My recent focus is building fast,
              local-first desktop and mobile tools where performance and user privacy are treated as
              core architecture requirements.
            </p>
            <p>
              Alongside product engineering in Rust, Flutter, and React, I explore cyber security
              and applied cryptography, from OS keyring credential isolation and encrypted local
              storage to custom AES S-box optimization. Outside code, strategy games keep my
              analytical thinking sharp.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface-dark p-6">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-zinc-200 dark:border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Github size={15} aria-hidden="true" />
                <span>GitHub Profile</span>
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

            {status === 'loading' && (
              <div className="space-y-4 animate-pulse" aria-busy="true" aria-label="Loading GitHub profile">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-zinc-200 dark:bg-elevated-dark shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-36 rounded bg-zinc-200 dark:bg-elevated-dark" />
                    <div className="h-3 w-24 rounded bg-zinc-200 dark:bg-elevated-dark" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-16 rounded-lg bg-zinc-100 dark:bg-elevated-dark" />
                  <div className="h-16 rounded-lg bg-zinc-100 dark:bg-elevated-dark" />
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="space-y-4">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Live GitHub metrics are temporarily unavailable (rate limit or network error).
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={fetchProfile}
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg border border-zinc-300 dark:border-white/15 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/30 transition-colors"
                  >
                    <RefreshCw size={14} aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg bg-cobalt text-white text-xs font-semibold hover:bg-cobalt-bright transition-colors"
                  >
                    <span>Open GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {status === 'ready' && githubData && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={githubData.avatar_url}
                    alt={`${githubData.name || PROFILE.name} GitHub avatar`}
                    width="64"
                    height="64"
                    className="w-16 h-16 rounded-full border border-zinc-200 dark:border-white/10 object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-50 truncate">
                      {githubData.name || PROFILE.name}
                    </h3>
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      @{githubData.login}
                    </p>
                    {githubData.location && (
                      <p className="inline-flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                        <MapPin size={12} aria-hidden="true" />
                        <span>{githubData.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian p-3.5">
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Public Repos</p>
                    <p className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">
                      {githubData.public_repos}
                    </p>
                  </div>
                  <div className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-obsidian p-3.5">
                    <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">Followers</p>
                    <p className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50 mt-1">
                      {githubData.followers}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

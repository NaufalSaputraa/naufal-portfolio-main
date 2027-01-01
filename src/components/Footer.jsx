import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.links.email;
    }
  };

  const socialLinks = [
    { label: 'GitHub', href: PROFILE.links.github },
    { label: 'LinkedIn', href: PROFILE.links.linkedin },
    { label: 'Instagram', href: PROFILE.links.instagram },
  ];

  return (
    <footer id="contact" className="py-16 md:py-20 scroll-mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-zinc-200 dark:border-white/10">
        <div className="space-y-3 max-w-xl">
          <p className="font-mono text-xs uppercase tracking-widest text-cobalt dark:text-cobalt-bright">
            Contact
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Available from February 2027 for a 3–6 month on-site software engineering internship.
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Based in Semarang and open to on-site roles in Semarang, Solo, Yogyakarta, and Jakarta. Reach out by email, or connect via GitHub and LinkedIn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.links.email}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-cobalt hover:bg-cobalt-bright text-white text-sm font-semibold transition-colors"
          >
            <Mail size={16} aria-hidden="true" />
            <span>Email Me</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-zinc-300 dark:border-white/15 bg-white dark:bg-surface-dark text-zinc-900 dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-white/30 text-sm font-medium transition-colors"
          >
            {copied ? (
              <>
                <Check size={16} className="text-emerald-500" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={16} aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Built in Semarang, Indonesia.</p>
        <div className="flex items-center gap-6">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

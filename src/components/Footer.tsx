import { Github, Linkedin, Moon, Sun } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

interface FooterProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const hasLinkedIn = Boolean(portfolioConfig.social.linkedInUrl.trim());

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-[#09090B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {portfolioConfig.personal.name}
            </p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {portfolioConfig.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={portfolioConfig.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayan Bagawan on GitHub"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            {hasLinkedIn && (
              <a
                href={portfolioConfig.social.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ayan Bagawan on LinkedIn"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-500">
          <p className="font-mono-tabular">
            &copy; {currentYear} {portfolioConfig.personal.name}. All rights reserved.
          </p>
          <p>{portfolioConfig.personal.university}</p>
        </div>
      </div>
    </footer>
  );
}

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
    <footer className="relative z-10 border-t border-[#E7DDD0] dark:border-[#2E2720] bg-[#FBF7F0] dark:bg-[#14110E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
              {portfolioConfig.personal.name}
            </p>
            <p className="text-sm text-[#6A5E52] dark:text-[#A89B8C]">
              {portfolioConfig.footer.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={portfolioConfig.social.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayan Bagawan on GitHub"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full text-sm text-[#6A5E52] dark:text-[#A89B8C] hover:text-[#1F1A15] dark:hover:text-[#F5EFE6] transition-colors"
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
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full text-sm text-[#6A5E52] dark:text-[#A89B8C] hover:text-[#1F1A15] dark:hover:text-[#F5EFE6] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            )}

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] text-xs font-medium text-[#4B4137] dark:text-[#E5DCD0] hover:border-[#B4532A] dark:hover:border-[#D97B48] transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D97B48]" />
                  <span>Cream</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#B4532A]" />
                  <span>Espresso</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E7DDD0] dark:border-[#2E2720] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#8C7E70] dark:text-[#7F7264]">
          <p className="font-mono-tabular">
            &copy; {currentYear} {portfolioConfig.personal.name}. All rights reserved.
          </p>
          <p>{portfolioConfig.personal.university}</p>
        </div>
      </div>
    </footer>
  );
}

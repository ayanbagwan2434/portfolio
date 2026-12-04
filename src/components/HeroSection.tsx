import { ArrowDownRight, ArrowUpRight, Compass, Download, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  resumeAvailable: boolean | null;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onNavigateSection,
  resumeAvailable,
}: HeroSectionProps) {
  const hasLinkedIn = Boolean(portfolioConfig.social.linkedInUrl.trim());
  const hasEmail = Boolean(portfolioConfig.social.email.trim());

  const handleResumeClick = () => {
    if (resumeAvailable) {
      const link = document.createElement('a');
      link.href = portfolioConfig.resume.pdfPath;
      link.download = 'Ayan_Bagawan_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onNavigateSection('resume');
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Subtle GPU-composited ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-blue-600/10 dark:bg-blue-500/10 blur-3xl animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-8%] w-[420px] h-[420px] rounded-full bg-zinc-400/10 dark:bg-blue-700/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-10 lg:pt-16 lg:pb-20">
        {/* Hero utility strip: availability & theme switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-8 sm:pb-8 sm:mb-12 border-b border-zinc-200/80 dark:border-zinc-800/70">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            <Compass className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="font-medium text-zinc-900 dark:text-zinc-200">
              {portfolioConfig.personal.availability}
            </span>
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
              ·
            </span>
            <span>Bengaluru, India</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[40px] rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-blue-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-blue-600" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>

        {/* Clean Editorial Typographic Hero (no photo placeholder) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl space-y-8"
        >
          <div className="space-y-5">
            <p className="text-base sm:text-lg font-medium text-blue-600 dark:text-blue-400 tracking-tight">
              {portfolioConfig.personal.heroGreeting}
            </p>

            <h1
              className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.06]"
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                textWrap: 'balance',
              }}
            >
              {portfolioConfig.personal.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
              {portfolioConfig.personal.heroDescription}
            </p>
          </div>

          <div className="space-y-6">
            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleResumeClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social & Contact Links */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
              <a
                href={portfolioConfig.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
              </a>

              {hasLinkedIn && (
                <>
                  <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                    /
                  </span>
                  <a
                    href={portfolioConfig.social.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors whitespace-nowrap"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                  </a>
                </>
              )}

              {hasEmail && (
                <>
                  <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                    /
                  </span>
                  <a
                    href={`mailto:${portfolioConfig.social.email}`}
                    className="inline-flex items-center gap-2 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{portfolioConfig.social.email}</span>
                  </a>
                </>
              )}
            </div>
          </div>
        </motion.div>

        {/* Full-Width Academic Anchor Strip */}
        <div className="mt-14 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Specialization</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {portfolioConfig.personal.educationFull}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Institution</p>
            <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {portfolioConfig.personal.university}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Expected Graduation
            </p>
            <p className="mt-1 text-sm font-semibold font-mono-tabular text-zinc-900 dark:text-zinc-100">
              {portfolioConfig.personal.expectedGraduation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

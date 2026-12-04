import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Compass, Download, Github, Linkedin, Moon, Sun, User } from 'lucide-react';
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
  const [imageFailed, setImageFailed] = useState(false);
  const [linkedInHintOpen, setLinkedInHintOpen] = useState(false);

  const hasProfilePhoto =
    Boolean(portfolioConfig.personal.profileImageUrl.trim()) && !imageFailed;
  const hasLinkedIn = Boolean(portfolioConfig.social.linkedInUrl.trim());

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
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 sm:pb-8 sm:mb-8 border-b border-zinc-200/80 dark:border-zinc-800/70">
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

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-5">
              <p className="text-base sm:text-lg font-medium text-blue-600 dark:text-blue-400 tracking-tight">
                {portfolioConfig.personal.heroGreeting}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 dark:text-zinc-50 leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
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

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">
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

                <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
                  /
                </span>

                {hasLinkedIn ? (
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
                ) : (
                  <button
                    type="button"
                    onClick={() => setLinkedInHintOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 font-medium transition-colors whitespace-nowrap"
                    aria-expanded={linkedInHintOpen}
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn (Configurable)</span>
                  </button>
                )}
              </div>

              {linkedInHintOpen && !hasLinkedIn && (
                <p className="text-xs text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 max-w-md">
                  Add your LinkedIn URL in{' '}
                  <code className="font-mono-tabular text-zinc-900 dark:text-zinc-200">
                    src/config/portfolio.ts
                  </code>{' '}
                  (<code className="font-mono-tabular">social.linkedInUrl</code>) to activate
                  this profile link.
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Column: Replaceable Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full min-h-[340px] lg:min-h-[420px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 overflow-hidden flex flex-col justify-between p-6">
              {hasProfilePhoto ? (
                <img
                  src={portfolioConfig.personal.profileImageUrl}
                  alt={portfolioConfig.personal.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <>
                  {/* Architectural grid pattern for clean replaceable portrait placeholder */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-40 dark:opacity-30"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 70% 25%, rgba(37, 99, 235, 0.16), transparent 55%), linear-gradient(to right, rgba(161, 161, 170, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 161, 170, 0.09) 1px, transparent 1px)',
                      backgroundSize: '100% 100%, 32px 32px, 32px 32px',
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>Portrait Frame</span>
                    <span className="font-mono-tabular">3:4</span>
                  </div>

                  <div className="relative z-10 my-auto flex flex-col items-center text-center py-8">
                    <div className="w-24 h-24 rounded-2xl border border-zinc-300 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/90 flex items-center justify-center shadow-sm mb-5">
                      <span className="font-display text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {portfolioConfig.personal.initials}
                      </span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>{portfolioConfig.personal.name}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-[24ch] leading-relaxed">
                      Profile image placeholder. Add your photo path in{' '}
                      <code className="font-mono-tabular text-zinc-700 dark:text-zinc-300">
                        portfolio.ts
                      </code>
                      .
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{portfolioConfig.personal.educationShort}</span>
                    <span className="font-mono-tabular">
                      Class of {portfolioConfig.personal.expectedGraduation}
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Academic Anchor Strip Below Split */}
        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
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

import { ArrowDownRight, ArrowUpRight, Download, Github, Linkedin, Mail, Moon, Sun } from 'lucide-react';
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
      className="relative overflow-hidden border-b border-[#E7DDD0] dark:border-[#2E2720]"
    >
      {/* Warm sunlight ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 right-[-8%] w-[540px] h-[540px] rounded-full bg-[#E9CBB3]/45 dark:bg-[#B4532A]/12 blur-3xl animate-ambient-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-[-10%] w-[440px] h-[440px] rounded-full bg-[#EFE2CE]/70 dark:bg-[#7C5A3A]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 lg:pt-14 lg:pb-24">
        {/* Top Editorial Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 sm:pb-7 sm:mb-14 border-b border-[#E7DDD0]/80 dark:border-[#2E2720]/80">
          <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-[#6A5E52] dark:text-[#A89B8C]">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4B6352] dark:bg-[#7FA88A] opacity-55" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4B6352] dark:bg-[#7FA88A]" />
            </span>
            <span className="font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
              {portfolioConfig.personal.availability}
            </span>
            <span aria-hidden="true" className="text-[#C7B9A6] dark:text-[#4F4337]">
              ·
            </span>
            <span>Bengaluru, India</span>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 min-h-[38px] rounded-full border border-[#E2D6C5] dark:border-[#342B22] bg-[#FFFDF9]/90 dark:bg-[#1E1914]/90 text-xs font-medium text-[#4B4137] dark:text-[#E5DCD0] hover:border-[#C9B9A3] dark:hover:border-[#4A3E33] transition-colors whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(31,26,21,0.04)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#D97B48]" />
                <span>Cream Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#B4532A]" />
                <span>Espresso Dark</span>
              </>
            )}
          </button>
        </div>

        {/* Asymmetric Editorial Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end"
        >
          <div className="lg:col-span-8 space-y-7">
            <div className="space-y-4">
              <p className="font-display italic text-lg sm:text-xl text-[#B4532A] dark:text-[#D97B48]">
                {portfolioConfig.personal.heroGreeting} —
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6] leading-[1.06]"
                style={{
                  fontSize: 'clamp(2.55rem, 5.1vw, 4.35rem)',
                  textWrap: 'balance',
                }}
              >
                Building Digital Experiences.{' '}
                <span className="italic font-normal text-[#5C4E41] dark:text-[#D9CBB9]">
                  Exploring Intelligent Systems.
                </span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#6A5E52] dark:text-[#B4A798] max-w-2xl">
                {portfolioConfig.personal.heroDescription}
              </p>
            </div>

            <div className="space-y-6 pt-1">
              {/* Tactile Pill CTAs */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('projects');
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_18px_-6px_rgba(31,26,21,0.3)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleResumeClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full border border-[#D8CBB8] dark:border-[#3A3026] bg-[#FFFDF9] dark:bg-[#1D1813] hover:border-[#B4532A] dark:hover:border-[#D97B48] text-[#1F1A15] dark:text-[#F5EFE6] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-[0_1px_2px_rgba(31,26,21,0.04)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
                >
                  <Download className="w-4 h-4 text-[#B4532A] dark:text-[#D97B48]" />
                  <span>Download Resume</span>
                </button>
              </div>

              {/* Editorial Contact Links */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-sm">
                <a
                  href={portfolioConfig.social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#4B4137] dark:text-[#D9CBB9] hover:text-[#B4532A] dark:hover:text-[#D97B48] font-medium transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </a>

                {hasLinkedIn && (
                  <>
                    <span aria-hidden="true" className="text-[#D4C7B4] dark:text-[#3E342A]">
                      /
                    </span>
                    <a
                      href={portfolioConfig.social.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#4B4137] dark:text-[#D9CBB9] hover:text-[#B4532A] dark:hover:text-[#D97B48] font-medium transition-colors whitespace-nowrap"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </>
                )}

                {hasEmail && (
                  <>
                    <span aria-hidden="true" className="text-[#D4C7B4] dark:text-[#3E342A]">
                      /
                    </span>
                    <a
                      href={`mailto:${portfolioConfig.social.email}`}
                      className="inline-flex items-center gap-1.5 text-[#4B4137] dark:text-[#D9CBB9] hover:text-[#B4532A] dark:hover:text-[#D97B48] font-medium transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{portfolioConfig.social.email}</span>
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Tactile Cream Dossier Note */}
          <div className="lg:col-span-4">
            <aside className="rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] p-6 sm:p-7 shadow-[0_12px_32px_-16px_rgba(31,26,21,0.12)] space-y-5">
              <div className="flex items-center justify-between border-b border-[#EFE6D8] dark:border-[#2B241D] pb-3.5">
                <span className="text-[11px] font-mono-tabular uppercase tracking-[0.14em] text-[#8C7E70] dark:text-[#988B7D]">
                  Current Chapter
                </span>
                <span className="text-[11px] font-mono-tabular text-[#B4532A] dark:text-[#D97B48]">
                  2025 — {portfolioConfig.personal.expectedGraduation}
                </span>
              </div>

              <dl className="space-y-4">
                <div>
                  <dt className="text-xs text-[#8C7E70] dark:text-[#988B7D]">Specialization</dt>
                  <dd className="mt-1 text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6] leading-snug">
                    {portfolioConfig.personal.educationFull}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#F2EAE0] dark:border-[#28211A]">
                  <dt className="text-xs text-[#8C7E70] dark:text-[#988B7D]">Institution</dt>
                  <dd className="mt-1 text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
                    {portfolioConfig.personal.university}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#F2EAE0] dark:border-[#28211A] flex items-center justify-between gap-4">
                  <div>
                    <dt className="text-xs text-[#8C7E70] dark:text-[#988B7D]">Class of</dt>
                    <dd className="mt-0.5 font-display text-lg font-semibold text-[#1F1A15] dark:text-[#F5EFE6] font-mono-tabular">
                      {portfolioConfig.personal.expectedGraduation}
                    </dd>
                  </div>
                  <a
                    href="#resume"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('resume');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B4532A] dark:text-[#D97B48] hover:underline underline-offset-4"
                  >
                    <span>View CV</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </dl>
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

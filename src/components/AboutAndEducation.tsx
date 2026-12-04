import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

export function AboutAndEducation() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="py-20 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">About</p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                  style={{ textWrap: 'balance' }}
                >
                  {portfolioConfig.about.heading}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-2xl">
                {portfolioConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">
                  Focus &amp; Interests
                </p>
                <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {portfolioConfig.about.interests.map((interest, idx) => (
                    <span key={interest}>
                      {interest}
                      {idx < portfolioConfig.about.interests.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                          {' · '}
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* 3 Information Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {portfolioConfig.about.cards.map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-5 transition-colors duration-150 hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {card.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 font-mono-tabular">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Timeline Section */}
      <section
        id="education"
        className="py-20 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-950/40"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Education</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Academic Path
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Formal undergraduate studies centered on software engineering and intelligent
                systems.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-s border-zinc-300 dark:border-zinc-800 ms-3 space-y-8">
                {portfolioConfig.education.map((entry) => (
                  <li key={entry.degree} className="ms-7">
                    <span
                      aria-hidden="true"
                      className="absolute -start-3.5 flex items-center justify-center w-7 h-7 rounded-full bg-white dark:bg-[#09090B] border border-zinc-300 dark:border-zinc-700 text-blue-600 dark:text-blue-400"
                    >
                      <GraduationCap className="w-3.5 h-3.5" />
                    </span>

                    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-6 space-y-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                          {entry.degree}
                        </h3>
                        <span className="text-sm font-mono-tabular text-zinc-500 dark:text-zinc-400">
                          {entry.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <span className="font-medium text-zinc-800 dark:text-zinc-200">
                          {entry.institution}
                        </span>
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                          ·
                        </span>
                        <span className="text-blue-600 dark:text-blue-400 font-medium">
                          {entry.status}
                        </span>
                      </div>

                      <ul className="pt-3 border-t border-zinc-200 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {entry.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="text-zinc-400 dark:text-zinc-600 select-none"
                            >
                              —
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

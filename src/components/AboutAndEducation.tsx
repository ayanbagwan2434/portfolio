import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

export function AboutAndEducation() {
  return (
    <>
      {/* About Section */}
      <section
        id="about"
        className="py-20 lg:py-28 border-b border-[#E7DDD0] dark:border-[#2E2720]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
                  01 · About
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
                  style={{ textWrap: 'balance' }}
                >
                  {portfolioConfig.about.heading}
                </h2>
              </div>

              <div className="space-y-4 text-base leading-[1.75] text-[#5C5044] dark:text-[#B4A798] max-w-2xl">
                {portfolioConfig.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-[#E7DDD0] dark:border-[#2E2720] space-y-3">
                <p className="text-xs font-mono-tabular uppercase tracking-[0.12em] text-[#8C7E70] dark:text-[#988B7D]">
                  Focus &amp; Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {portfolioConfig.about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="inline-flex items-center px-3 py-1.5 rounded-full border border-[#E4D9C8] dark:border-[#342B22] bg-[#F4EDE2]/80 dark:bg-[#1E1914] text-xs font-medium text-[#4B4137] dark:text-[#DFD4C5]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Unified Warm Editorial Ledger */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] divide-y divide-[#EFE6D8] dark:divide-[#2B241D] shadow-[0_12px_32px_-18px_rgba(31,26,21,0.1)]">
                {portfolioConfig.about.cards.map((card, idx) => (
                  <div
                    key={card.label}
                    className="p-5 sm:p-6 flex items-baseline justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono-tabular uppercase tracking-[0.12em] text-[#8C7E70] dark:text-[#988B7D]">
                        {card.label}
                      </p>
                      <p className="font-display text-xl font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
                        {card.value}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-xs text-[#C7B9A6] dark:text-[#574A3D]">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education Timeline Section */}
      <section
        id="education"
        className="py-20 lg:py-28 border-b border-[#E7DDD0] dark:border-[#2E2720] bg-[#F4EDE2]/65 dark:bg-[#181410]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-4 space-y-2.5">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
                02 · Education
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]">
                Academic Path
              </h2>
              <p className="text-sm text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
                Formal undergraduate studies centered on software engineering and intelligent
                systems.
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative border-s border-[#D8CBB8] dark:border-[#342B22] ms-3 space-y-8">
                {portfolioConfig.education.map((entry) => (
                  <li key={entry.degree} className="ms-7">
                    <span
                      aria-hidden="true"
                      className="absolute -start-4 flex items-center justify-center w-8 h-8 rounded-full bg-[#FFFDF9] dark:bg-[#1B1712] border border-[#D8CBB8] dark:border-[#3A3026] text-[#B4532A] dark:text-[#D97B48] shadow-sm"
                    >
                      <GraduationCap className="w-4 h-4" />
                    </span>

                    <div className="rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] p-6 sm:p-7 space-y-4 shadow-[0_12px_32px_-18px_rgba(31,26,21,0.1)]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
                          {entry.degree}
                        </h3>
                        <span className="text-xs font-mono-tabular px-2.5 py-1 rounded-full bg-[#F4EDE2] dark:bg-[#251F19] text-[#6A5E52] dark:text-[#C5B8A8]">
                          {entry.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#6A5E52] dark:text-[#A89B8C]">
                        <span className="font-medium text-[#1F1A15] dark:text-[#EFE6D8]">
                          {entry.institution}
                        </span>
                        <span aria-hidden="true" className="text-[#C7B9A6] dark:text-[#4F4337]">
                          ·
                        </span>
                        <span className="text-[#4B6352] dark:text-[#89B094] font-medium">
                          {entry.status}
                        </span>
                      </div>

                      <ul className="pt-4 border-t border-[#EFE6D8] dark:border-[#2B241D] grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#5C5044] dark:text-[#B4A798]">
                        {entry.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="text-[#B4532A] dark:text-[#D97B48] select-none"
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

import { Code2, Database, Layout, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Database,
  tools: Wrench,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 lg:py-28 border-b border-[#E7DDD0] dark:border-[#2E2720]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
              03 · Technical Skills
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
              style={{ textWrap: 'balance' }}
            >
              Core Stack &amp; Engineering Tools
            </h2>
            <p className="text-base text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
              Technologies and foundations I actively apply across web development, databases, and
              AI-assisted product building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {portfolioConfig.skills.map((category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <div
                  key={category.id}
                  className="group rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] p-6 sm:p-7 transition-all duration-200 hover:border-[#CBBBA4] dark:hover:border-[#473B2F] shadow-[0_10px_28px_-18px_rgba(31,26,21,0.08)]"
                >
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EFE6D8] dark:border-[#2B241D]">
                    <div>
                      <span className="text-[11px] font-mono-tabular uppercase tracking-[0.12em] text-[#B4532A] dark:text-[#D97B48]">
                        0{index + 1}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-[#7B6E60] dark:text-[#988B7D]">
                        {category.subtitle}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-[#E7DDD0] dark:border-[#342B22] bg-[#FBF7F0] dark:bg-[#241E18] flex items-center justify-center text-[#B4532A] dark:text-[#D97B48] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-[#F3ECE2] dark:divide-[#27201A]">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm font-medium text-[#2F2720] dark:text-[#E5DCD0]"
                      >
                        <span>{item}</span>
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#D8CBB8] dark:bg-[#4A3E33] group-hover:bg-[#B4532A] dark:group-hover:bg-[#D97B48] transition-colors"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

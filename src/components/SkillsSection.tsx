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
      className="py-20 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-12"
        >
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Technical Skills
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              Core Stack &amp; Engineering Tools
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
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
                  className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-6 sm:p-7 transition-all duration-200 hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800/80">
                    <div>
                      <span className="text-xs font-mono-tabular text-zinc-400 dark:text-zinc-500">
                        0{index + 1}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                        {category.subtitle}
                      </p>
                    </div>
                    <div className="w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-zinc-100 dark:divide-zinc-800/70">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between text-sm font-medium text-zinc-800 dark:text-zinc-200"
                      >
                        <span>{item}</span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-zinc-400 dark:text-zinc-600 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                        >
                          /
                        </span>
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

import { useMemo, useState } from 'react';
import { ArrowUpRight, Github, Globe, Maximize2 } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig, type ProjectFilterKey, type ProjectItem } from '../config/portfolio';
import { filterProjects } from '../utils/portfolio';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';

const FILTER_TABS: { key: ProjectFilterKey; label: string }[] = [
  { key: 'all', label: 'All Projects' },
  { key: 'featured', label: 'Featured' },
  { key: 'ai-wellness', label: 'AI & Systems' },
  { key: 'fintech-productivity', label: 'FinTech & Productivity' },
];

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const hasGithub = Boolean(project.githubUrl?.trim());
  const hasDemo = Boolean(project.liveDemoUrl?.trim());

  return (
    <article className="group flex flex-col rounded-2xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#C9B8A0] dark:hover:border-[#493D31] shadow-[0_10px_30px_-18px_rgba(31,26,21,0.1)] hover:shadow-[0_20px_42px_-20px_rgba(31,26,21,0.18)]">
      <ProjectVisual project={project} />

      <div className="flex-1 p-6 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#7B6E60] dark:text-[#988B7D]">
            <span>{project.shortLabel}</span>
            {project.featured && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#B4532A] dark:text-[#D97B48]">Featured</span>
              </>
            )}
          </div>

          <h3 className="font-display text-xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-[#5C5044] dark:text-[#B4A798]">
            {project.description}
          </p>

          <ul className="pt-1.5 space-y-1.5 text-xs text-[#6A5E52] dark:text-[#A89B8C]">
            {project.highlights.slice(0, 3).map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#B4532A] dark:text-[#D97B48]">
                  —
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#EFE6D8] dark:border-[#2B241D]">
          <p className="text-xs font-mono-tabular text-[#7B6E60] dark:text-[#988B7D]">
            {project.technologies.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Details</span>
            </button>

            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-[#D8CBB8] dark:border-[#3A3026] text-xs font-medium text-[#3D342C] dark:text-[#E5DCD0] hover:bg-[#F4EDE2] dark:hover:bg-[#251F19] transition-colors whitespace-nowrap shrink-0"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            {hasDemo ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-[#B4532A]/40 dark:border-[#D97B48]/40 text-[#B4532A] dark:text-[#D97B48] hover:bg-[#B4532A]/10 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-full border border-[#E7DDD0] dark:border-[#2E2720] text-xs font-medium text-[#7B6E60] dark:text-[#988B7D] hover:text-[#1F1A15] dark:hover:text-[#F5EFE6] hover:border-[#CBBBA4] dark:hover:border-[#493D31] transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Demo Pending</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(portfolioConfig.projects, activeFilter),
    [activeFilter]
  );

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 border-b border-[#E7DDD0] dark:border-[#2E2720] bg-[#F4EDE2]/65 dark:bg-[#181410]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-10"
        >
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="max-w-xl space-y-2.5">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
                04 · Selected Work
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
                style={{ textWrap: 'balance' }}
              >
                Featured Projects
              </h2>
              <p className="text-base text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
                Product concepts and practical applications spanning healthcare logistics, financial
                tracking, AI-assisted wellness, and productivity.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1.5 rounded-full border border-[#DFD2C0] dark:border-[#322921] bg-[#EBE1D2] dark:bg-[#221C16] self-start shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-3.5 py-2 min-h-[38px] rounded-full text-xs font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#B4532A] ${
                      isActive
                        ? 'bg-[#FFFDF9] dark:bg-[#F5EFE6] text-[#1F1A15] dark:text-[#14110E] shadow-[0_1px_4px_rgba(31,26,21,0.12)]'
                        : 'text-[#6A5E52] dark:text-[#A89B8C] hover:text-[#1F1A15] dark:hover:text-[#F5EFE6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-testid="projects-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(item) => setSelectedProject(item)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

import { useMemo, useState, type MouseEvent } from 'react';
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
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 4).toFixed(2)),
      rotateY: Number((x * 4).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const hasGithub = Boolean(project.githubUrl?.trim());
  const hasDemo = Boolean(project.liveDemoUrl?.trim());

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="group flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700"
    >
      <ProjectVisual project={project} />

      <div className="flex-1 p-6 flex flex-col justify-between space-y-5">
        <div className="space-y-3">
          {/* Unboxed editorial metadata row (Zero-Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span>{project.shortLabel}</span>
            {project.featured && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-blue-600 dark:text-blue-400">Featured</span>
              </>
            )}
          </div>

          <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {project.title}
          </h3>

          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>

          <ul className="pt-2 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
            {project.highlights.slice(0, 3).map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">
                  —
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80">
          <p className="text-xs font-mono-tabular text-zinc-500 dark:text-zinc-400">
            {project.technologies.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Details</span>
            </button>

            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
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
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-blue-600/30 text-blue-600 dark:text-blue-400 hover:bg-blue-600/10 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors whitespace-nowrap shrink-0"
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
      className="py-20 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-950/40"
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
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Selected Work
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                style={{ textWrap: 'balance' }}
              >
                Featured Projects
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Product concepts and practical applications spanning healthcare logistics, financial
                tracking, AI-assisted wellness, and productivity.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 self-start shrink-0"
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
                    className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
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

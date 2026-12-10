import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Globe, X } from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasGithub = Boolean(project.githubUrl?.trim());
  const hasDemo = Boolean(project.liveDemoUrl?.trim());
  const gallery = project.galleryImages && project.galleryImages.length > 0 ? project.galleryImages : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D0D10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-zinc-950/75 hover:bg-zinc-900 text-zinc-100 border border-zinc-700/80 transition-colors focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          <X className="w-4 h-4" />
        </button>

        {gallery ? (
          <div className="relative bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80">
            <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
              <img
                src={gallery[activeSlide]}
                alt={`${project.title} screenshot ${activeSlide + 1} of ${gallery.length}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-950/90 border-t border-zinc-800 text-xs text-zinc-300">
                <span className="font-mono-tabular">
                  Screenshot {activeSlide + 1} / {gallery.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous screenshot"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                    }
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-zinc-700 hover:bg-zinc-800 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-zinc-700 hover:bg-zinc-800 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <ProjectVisual project={project} />
        )}

        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>{project.shortLabel}</span>
              {project.featured && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-blue-600 dark:text-blue-400">
                    Featured Project
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {project.title}
            </h3>
          </div>

          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {project.description}
          </p>

          <div className="space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {project.highlightsTitle}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <h4 className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Technologies</h4>
            <p className="text-sm font-mono-tabular text-zinc-800 dark:text-zinc-200">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-zinc-300 dark:border-zinc-700 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Repository URL not linked yet
                </span>
              )}

              {hasDemo ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-dashed border-zinc-300 dark:border-zinc-700 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Demo Placeholder</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

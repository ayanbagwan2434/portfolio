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
  const gallery =
    project.galleryImages && project.galleryImages.length > 0 ? project.galleryImages : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1A15]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FFFDF9] dark:bg-[#191511] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#1F1A15]/80 hover:bg-[#1F1A15] text-[#FBF7F0] border border-[#4A3E33] transition-colors focus-visible:outline-2 focus-visible:outline-[#B4532A]"
        >
          <X className="w-4 h-4" />
        </button>

        {gallery ? (
          <div className="relative bg-[#1A1511] border-b border-[#E4D9C8] dark:border-[#2E2720]">
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#1A1511] flex items-center justify-center">
              <img
                src={gallery[activeSlide]}
                alt={`${project.title} screenshot ${activeSlide + 1} of ${gallery.length}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#1F1914] border-t border-[#342B22] text-xs text-[#DFD4C5]">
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
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#4A3E33] hover:bg-[#2C241D] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next screenshot"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#4A3E33] hover:bg-[#2C241D] transition-colors"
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
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7B6E60] dark:text-[#988B7D]">
              <span>{project.shortLabel}</span>
              {project.featured && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#B4532A] dark:text-[#D97B48]">
                    Featured Project
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
            >
              {project.title}
            </h3>
          </div>

          <p className="text-base leading-relaxed text-[#5C5044] dark:text-[#C5B8A8]">
            {project.description}
          </p>

          <div className="space-y-3 pt-4 border-t border-[#EFE6D8] dark:border-[#2B241D]">
            <h4 className="text-sm font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
              {project.highlightsTitle}
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#5C5044] dark:text-[#B4A798]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-[#B4532A] dark:text-[#D97B48]">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 pt-4 border-t border-[#EFE6D8] dark:border-[#2B241D]">
            <h4 className="text-xs font-mono-tabular uppercase tracking-[0.12em] text-[#8C7E70] dark:text-[#988B7D]">
              Technologies
            </h4>
            <p className="text-sm font-mono-tabular text-[#3D342C] dark:text-[#E5DCD0]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="pt-4 border-t border-[#EFE6D8] dark:border-[#2B241D] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {hasGithub ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-full border border-[#D8CBB8] dark:border-[#3A3026] text-sm font-medium text-[#1F1A15] dark:text-[#F5EFE6] hover:bg-[#F4EDE2] dark:hover:bg-[#241E18] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-[#7B6E60] dark:text-[#988B7D]">
                  Repository URL not linked yet
                </span>
              )}

              {hasDemo ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full border border-dashed border-[#D8CBB8] dark:border-[#3A3026] text-xs font-medium text-[#7B6E60] dark:text-[#988B7D]">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Live Demo Placeholder</span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-full text-sm font-medium text-[#5C5044] dark:text-[#C5B8A8] hover:bg-[#F4EDE2] dark:hover:bg-[#241E18] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

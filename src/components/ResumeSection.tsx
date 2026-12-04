import { useState } from 'react';
import { Download, Eye, FileText, Info, X } from 'lucide-react';
import { motion } from 'motion/react';
import { portfolioConfig } from '../config/portfolio';

interface ResumeSectionProps {
  resumeAvailable: boolean | null;
}

export function ResumeSection({ resumeAvailable }: ResumeSectionProps) {
  const [showInstructions, setShowInstructions] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);

  const handleDownload = () => {
    if (resumeAvailable) {
      const link = document.createElement('a');
      link.href = portfolioConfig.resume.pdfPath;
      link.download = 'Ayan_Bagawan_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setShowInstructions(true);
  };

  const handleView = () => {
    if (resumeAvailable) {
      setViewerOpen(true);
      return;
    }
    setShowInstructions(true);
  };

  return (
    <section
      id="resume"
      className="py-20 lg:py-24 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-8 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Resume</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                style={{ textWrap: 'balance' }}
              >
                {portfolioConfig.resume.heading}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl">
                {portfolioConfig.resume.description}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={handleView}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Eye className="w-4 h-4" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          {/* Resume Availability Placeholder & Setup Guide */}
          {resumeAvailable === false && (
            <div
              data-testid="resume-placeholder"
              className={`mt-8 rounded-xl border p-5 transition-colors ${
                showInstructions
                  ? 'border-blue-500/60 bg-blue-50/60 dark:bg-blue-950/20'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">
                  {showInstructions ? (
                    <Info className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                    Resume PDF not added yet ({portfolioConfig.resume.pdfPath})
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    To enable direct PDF viewing and downloads, place your resume file at{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 text-xs">
                      public/resume.pdf
                    </code>{' '}
                    or update{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 text-xs">
                      resume.pdfPath
                    </code>{' '}
                    in{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-zinc-200/70 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-200 text-xs">
                      src/config/portfolio.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Inline PDF Viewer Dialog when PDF exists */}
      {viewerOpen && resumeAvailable && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume PDF Preview"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setViewerOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-800">
              <span className="text-sm font-medium text-zinc-100">
                Ayan Bagawan — Resume
              </span>
              <button
                type="button"
                onClick={() => setViewerOpen(false)}
                aria-label="Close resume viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-300 hover:bg-zinc-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <iframe
              title="Ayan Bagawan Resume PDF"
              src={portfolioConfig.resume.pdfPath}
              className="w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}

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
      className="py-20 lg:py-28 border-b border-[#E7DDD0] dark:border-[#2E2720]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[#DFD2C0] dark:border-[#322921] bg-[#FFFDF9] dark:bg-[#1B1712] p-8 sm:p-10 lg:p-14 shadow-[0_18px_42px_-24px_rgba(31,26,21,0.14)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.16em] text-[#B4532A] dark:text-[#D97B48]">
                05 · Curriculum Vitae
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6]"
                style={{ textWrap: 'balance' }}
              >
                {portfolioConfig.resume.heading}
              </h2>
              <p className="text-base text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed max-w-xl">
                {portfolioConfig.resume.description}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 shadow-[0_6px_18px_-6px_rgba(31,26,21,0.28)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={handleView}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full border border-[#D8CBB8] dark:border-[#3A3026] bg-[#FBF7F0] dark:bg-[#231D17] hover:border-[#B4532A] dark:hover:border-[#D97B48] text-[#1F1A15] dark:text-[#F5EFE6] text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
              >
                <Eye className="w-4 h-4 text-[#B4532A] dark:text-[#D97B48]" />
                <span>View Resume</span>
              </button>
            </div>
          </div>

          {/* Resume Availability Placeholder & Setup Guide */}
          {resumeAvailable === false && (
            <div
              data-testid="resume-placeholder"
              className={`mt-8 rounded-2xl border p-5 transition-colors ${
                showInstructions
                  ? 'border-[#B4532A]/50 bg-[#FBF1E9] dark:bg-[#2A1D16]'
                  : 'border-[#E7DDD0] dark:border-[#2E2720] bg-[#FBF7F0] dark:bg-[#14110E]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-full border border-[#E4D9C8] dark:border-[#342B22] bg-[#FFFDF9] dark:bg-[#1E1914] flex items-center justify-center text-[#B4532A] dark:text-[#D97B48] shrink-0 mt-0.5">
                  {showInstructions ? (
                    <Info className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                </div>
                <div className="space-y-2 text-sm">
                  <p className="font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
                    Resume PDF not added yet ({portfolioConfig.resume.pdfPath})
                  </p>
                  <p className="text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
                    To enable direct PDF viewing and downloads, place your resume file at{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#EFE6D8] dark:bg-[#2B241D] text-[#1F1A15] dark:text-[#F5EFE6] text-xs">
                      public/resume.pdf
                    </code>{' '}
                    or update{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#EFE6D8] dark:bg-[#2B241D] text-[#1F1A15] dark:text-[#F5EFE6] text-xs">
                      resume.pdfPath
                    </code>{' '}
                    in{' '}
                    <code className="font-mono-tabular px-1.5 py-0.5 rounded bg-[#EFE6D8] dark:bg-[#2B241D] text-[#1F1A15] dark:text-[#F5EFE6] text-xs">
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1A15]/75 backdrop-blur-sm"
          onClick={() => setViewerOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] rounded-2xl border border-[#3E342A] bg-[#191511] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2E2720]">
              <span className="font-display text-sm font-medium text-[#F5EFE6]">
                Ayan Bagawan — Resume
              </span>
              <button
                type="button"
                onClick={() => setViewerOpen(false)}
                aria-label="Close resume viewer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full text-[#DFD4C5] hover:bg-[#2B241D] transition-colors"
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

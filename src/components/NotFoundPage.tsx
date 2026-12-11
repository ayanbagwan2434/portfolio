import { ArrowLeft } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export function NotFoundPage({ onReturnHome }: NotFoundPageProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-[#FBF7F0] dark:bg-[#14110E] text-[#1F1A15] dark:text-[#F5EFE6]">
      <div className="max-w-lg w-full rounded-3xl border border-[#E4D9C8] dark:border-[#2E2720] bg-[#FFFDF9] dark:bg-[#1B1712] p-8 sm:p-10 space-y-6 shadow-[0_18px_42px_-22px_rgba(31,26,21,0.14)]">
        <div className="flex items-center justify-between text-xs text-[#8C7E70] dark:text-[#988B7D]">
          <span className="font-mono-tabular font-semibold">{portfolioConfig.personal.initials}</span>
          <span className="font-mono-tabular">Error 404</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#1F1A15] dark:text-[#F5EFE6] font-mono-tabular">
            404
          </h1>
          <h2 className="font-display text-xl font-semibold text-[#1F1A15] dark:text-[#F5EFE6]">
            Page Not Found
          </h2>
          <p className="text-sm sm:text-base text-[#6A5E52] dark:text-[#A89B8C] leading-relaxed">
            The route you requested does not exist on this portfolio. Return to the main page to
            explore projects, skills, and contact details.
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#1F1A15] hover:bg-[#B4532A] dark:bg-[#F5EFE6] dark:hover:bg-[#D97B48] text-[#FBF7F0] dark:text-[#14110E] text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4532A]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </div>
    </main>
  );
}

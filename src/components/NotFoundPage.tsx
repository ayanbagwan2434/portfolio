import { ArrowLeft } from 'lucide-react';
import { portfolioConfig } from '../config/portfolio';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export function NotFoundPage({ onReturnHome }: NotFoundPageProps) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100">
      <div className="max-w-lg w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-8 sm:p-10 space-y-6">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-mono-tabular font-semibold">{portfolioConfig.personal.initials}</span>
          <span className="font-mono-tabular">Error 404</span>
        </div>

        <div className="space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 font-mono-tabular">
            404
          </h1>
          <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-zinc-100">
            Page Not Found
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            The route you requested does not exist on this portfolio. Return to the main page to
            explore projects, skills, and contact details.
          </p>
        </div>

        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </div>
    </main>
  );
}

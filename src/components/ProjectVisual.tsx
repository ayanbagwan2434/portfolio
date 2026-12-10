import { useState } from 'react';
import { CheckSquare, Gamepad2, Layers, Wallet } from 'lucide-react';
import type { ProjectItem } from '../config/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (project.imageUrl && !imageError) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800/80">
        <img
          src={project.imageUrl}
          alt={`${project.title} visual showcase`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 flex items-center justify-center p-6">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.2), transparent 65%), linear-gradient(to right, rgba(161, 161, 170, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(161, 161, 170, 0.08) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px, 24px 24px',
        }}
      />

      {project.visualVariant === 'rpg' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-zinc-800 bg-zinc-900/90 p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
              <Gamepad2 className="w-3.5 h-3.5 text-blue-400" />
              <span>Quest Log</span>
            </span>
            <span className="font-mono-tabular text-blue-400">RPG System</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div className="h-full w-3/4 bg-blue-500 rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-7 rounded-md bg-zinc-800/80 border border-zinc-700/50" />
              <div className="h-7 rounded-md bg-zinc-800/80 border border-zinc-700/50" />
              <div className="h-7 rounded-md bg-blue-600/20 border border-blue-500/40" />
            </div>
          </div>
        </div>
      )}

      {project.visualVariant === 'ledger' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-zinc-800 bg-zinc-900/90 p-4 space-y-3 shadow-lg">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
              <Wallet className="w-3.5 h-3.5 text-blue-400" />
              <span>Monthly Ledger</span>
            </span>
            <span className="font-mono-tabular text-zinc-400">Budget</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-end gap-1.5 h-12 pt-2">
              <div className="flex-1 bg-zinc-800 rounded-sm h-5" />
              <div className="flex-1 bg-zinc-800 rounded-sm h-8" />
              <div className="flex-1 bg-blue-500/70 rounded-sm h-10" />
              <div className="flex-1 bg-zinc-700 rounded-sm h-6" />
              <div className="flex-1 bg-blue-500 rounded-sm h-11" />
            </div>
            <div className="h-1.5 w-2/3 rounded bg-zinc-800" />
          </div>
        </div>
      )}

      {project.visualVariant === 'tasks' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-zinc-800 bg-zinc-900/90 p-4 space-y-2.5 shadow-lg">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-zinc-200">
              <CheckSquare className="w-3.5 h-3.5 text-blue-400" />
              <span>Task Queue</span>
            </span>
            <span className="font-mono-tabular text-zinc-400">CRUD</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 rounded-md bg-zinc-800/70 px-2.5 py-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 shrink-0" />
              <span className="h-1.5 w-28 rounded bg-zinc-600" />
            </div>
            <div className="flex items-center gap-2 rounded-md bg-zinc-800/40 px-2.5 py-1.5">
              <span className="w-2.5 h-2.5 rounded-sm border border-zinc-600 shrink-0" />
              <span className="h-1.5 w-20 rounded bg-zinc-700" />
            </div>
          </div>
        </div>
      )}

      {!project.visualVariant && (
        <div className="relative z-10 flex flex-col items-center gap-2 text-zinc-400">
          <Layers className="w-8 h-8 text-blue-400" />
          <span className="text-xs font-medium text-zinc-300">{project.title}</span>
        </div>
      )}
    </div>
  );
}

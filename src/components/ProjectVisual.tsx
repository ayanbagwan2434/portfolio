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
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFE6D8] dark:bg-[#231D17] border-b border-[#E4D9C8] dark:border-[#2E2720]">
        <img
          src={project.imageUrl}
          alt={`${project.title} visual showcase`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1F1A15]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F5EDE1] dark:bg-[#17130F] border-b border-[#E4D9C8] dark:border-[#2E2720] flex items-center justify-center p-6">
      {/* Warm architectural dot/grid paper */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 dark:opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(180, 83, 42, 0.14), transparent 65%), linear-gradient(to right, rgba(140, 126, 112, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 126, 112, 0.12) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 24px 24px, 24px 24px',
        }}
      />

      {project.visualVariant === 'rpg' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FFFDF9]/95 dark:bg-[#211B16]/95 p-4 space-y-3 shadow-[0_8px_24px_-12px_rgba(31,26,21,0.2)]">
          <div className="flex items-center justify-between text-xs text-[#6A5E52] dark:text-[#A89B8C]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
              <Gamepad2 className="w-3.5 h-3.5 text-[#B4532A] dark:text-[#D97B48]" />
              <span>Quest Log</span>
            </span>
            <span className="font-mono-tabular text-[#B4532A] dark:text-[#D97B48]">RPG System</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 rounded-full bg-[#EFE6D8] dark:bg-[#2E261E] overflow-hidden">
              <div className="h-full w-3/4 bg-[#B4532A] dark:bg-[#D97B48] rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-7 rounded-md bg-[#F4EDE2] dark:bg-[#2A221B] border border-[#E4D9C8] dark:border-[#382E25]" />
              <div className="h-7 rounded-md bg-[#F4EDE2] dark:bg-[#2A221B] border border-[#E4D9C8] dark:border-[#382E25]" />
              <div className="h-7 rounded-md bg-[#B4532A]/15 dark:bg-[#D97B48]/20 border border-[#B4532A]/35 dark:border-[#D97B48]/40" />
            </div>
          </div>
        </div>
      )}

      {project.visualVariant === 'ledger' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FFFDF9]/95 dark:bg-[#211B16]/95 p-4 space-y-3 shadow-[0_8px_24px_-12px_rgba(31,26,21,0.2)]">
          <div className="flex items-center justify-between text-xs text-[#6A5E52] dark:text-[#A89B8C]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
              <Wallet className="w-3.5 h-3.5 text-[#4B6352] dark:text-[#7FA88A]" />
              <span>Monthly Ledger</span>
            </span>
            <span className="font-mono-tabular text-[#7B6E60] dark:text-[#988B7D]">Budget</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-end gap-1.5 h-12 pt-2">
              <div className="flex-1 bg-[#E7DDD0] dark:bg-[#332A22] rounded-sm h-5" />
              <div className="flex-1 bg-[#E7DDD0] dark:bg-[#332A22] rounded-sm h-8" />
              <div className="flex-1 bg-[#4B6352]/75 dark:bg-[#7FA88A]/75 rounded-sm h-10" />
              <div className="flex-1 bg-[#D8CBB8] dark:bg-[#41362C] rounded-sm h-6" />
              <div className="flex-1 bg-[#B4532A] dark:bg-[#D97B48] rounded-sm h-11" />
            </div>
            <div className="h-1.5 w-2/3 rounded bg-[#E7DDD0] dark:bg-[#332A22]" />
          </div>
        </div>
      )}

      {project.visualVariant === 'tasks' && (
        <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-[#DFD2C0] dark:border-[#342B22] bg-[#FFFDF9]/95 dark:bg-[#211B16]/95 p-4 space-y-2.5 shadow-[0_8px_24px_-12px_rgba(31,26,21,0.2)]">
          <div className="flex items-center justify-between text-xs text-[#6A5E52] dark:text-[#A89B8C]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
              <CheckSquare className="w-3.5 h-3.5 text-[#B4532A] dark:text-[#D97B48]" />
              <span>Task Queue</span>
            </span>
            <span className="font-mono-tabular text-[#7B6E60] dark:text-[#988B7D]">CRUD</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 rounded-md bg-[#F4EDE2] dark:bg-[#2A221B] px-2.5 py-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#B4532A] dark:bg-[#D97B48] shrink-0" />
              <span className="h-1.5 w-28 rounded bg-[#C7B9A6] dark:bg-[#574A3D]" />
            </div>
            <div className="flex items-center gap-2 rounded-md bg-[#F9F4EC] dark:bg-[#241D17] px-2.5 py-1.5">
              <span className="w-2.5 h-2.5 rounded-sm border border-[#C7B9A6] dark:border-[#574A3D] shrink-0" />
              <span className="h-1.5 w-20 rounded bg-[#DDD1C0] dark:bg-[#3E342A]" />
            </div>
          </div>
        </div>
      )}

      {!project.visualVariant && (
        <div className="relative z-10 flex flex-col items-center gap-2 text-[#6A5E52] dark:text-[#A89B8C]">
          <Layers className="w-8 h-8 text-[#B4532A] dark:text-[#D97B48]" />
          <span className="text-xs font-medium text-[#1F1A15] dark:text-[#F5EFE6]">
            {project.title}
          </span>
        </div>
      )}
    </div>
  );
}

import type { StepStatus } from '@/hooks/useTransform';

interface StepCardProps {
  step: number;
  label: string;
  status: StepStatus;
}

export function StepCard({ step, label, status }: StepCardProps) {
  return (
    <div className="flex flex-col items-center gap-2 flex-1">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
          ${status === 'pending' ? 'bg-white/10 text-gray-400' : ''}
          ${status === 'active' ? 'bg-violet-600 text-white ring-4 ring-violet-500/30 animate-pulse' : ''}
          ${status === 'done' ? 'bg-emerald-500 text-white' : ''}
        `}
      >
        {status === 'done' ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          step
        )}
      </div>
      <span
        className={`text-xs text-center transition-colors
          ${status === 'pending' ? 'text-gray-500' : ''}
          ${status === 'active' ? 'text-violet-300 font-medium' : ''}
          ${status === 'done' ? 'text-emerald-400' : ''}
        `}
      >
        {label}
      </span>
    </div>
  );
}

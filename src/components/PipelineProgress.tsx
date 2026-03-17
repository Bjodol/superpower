import { StepCard } from './StepCard';
import type { StepState } from '@/hooks/useTransform';

interface PipelineProgressProps {
  steps: StepState[];
}

export function PipelineProgress({ steps }: PipelineProgressProps) {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8">
      <div className="flex items-start gap-0">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start flex-1">
            <StepCard step={i + 1} label={step.label} status={step.status} />
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mt-5 transition-colors
                  ${step.status === 'done' ? 'bg-emerald-500' : 'bg-white/10'}
                `}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useTransform } from '@/hooks/useTransform';
import { FlawInput } from './FlawInput';
import { PipelineProgress } from './PipelineProgress';
import { ResultCard } from './ResultCard';

export function TransformShell() {
  const { status, steps, post, error, submit, reset } = useTransform();

  return (
    <div className="w-full">
      <FlawInput onSubmit={submit} disabled={status === 'running'} />

      {(status === 'running' || status === 'done') && (
        <PipelineProgress steps={steps} />
      )}

      {status === 'error' && error && (
        <div className="w-full max-w-2xl mx-auto mt-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300 text-sm">
          <span className="font-semibold">Error: </span>{error}
          <button
            onClick={reset}
            className="ml-3 underline hover:no-underline text-red-300"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'done' && post && (
        <ResultCard post={post} onReset={reset} />
      )}
    </div>
  );
}

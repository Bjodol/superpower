'use client';

import { useCallback, useRef, useState } from 'react';
import type { SSEEvent } from '@/lib/types';

export type StepStatus = 'pending' | 'active' | 'done';

export interface StepState {
  label: string;
  status: StepStatus;
}

export type TransformStatus = 'idle' | 'running' | 'done' | 'error';

const INITIAL_STEPS: StepState[] = [
  { label: 'Analyzing your flaw...', status: 'pending' },
  { label: 'Forging your superpower...', status: 'pending' },
  { label: 'Writing your LinkedIn post...', status: 'pending' },
];

export function useTransform() {
  const [status, setStatus] = useState<TransformStatus>('idle');
  const [steps, setSteps] = useState<StepState[]>(INITIAL_STEPS);
  const [post, setPost] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
    setSteps(INITIAL_STEPS);
    setPost(null);
    setError(null);
  }, []);

  const submit = useCallback(async (flaw: string) => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('running');
    setSteps(INITIAL_STEPS);
    setPost(null);
    setError(null);

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flaw }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: 'Request failed' }));
        throw new Error(err.error ?? 'Request failed');
      }

      const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += value;
        const parts = buffer.split('\n\n');
        buffer = parts.pop() ?? '';

        for (const part of parts) {
          const line = part.trim();
          if (!line.startsWith('data: ')) continue;

          let event: SSEEvent;
          try {
            event = JSON.parse(line.slice(6)) as SSEEvent;
          } catch {
            continue;
          }

          if (event.type === 'step_start') {
            setSteps(prev =>
              prev.map((s, i) =>
                i === event.step - 1
                  ? { ...s, label: event.label, status: 'active' }
                  : s
              )
            );
          } else if (event.type === 'step_done') {
            setSteps(prev =>
              prev.map((s, i) =>
                i === event.step - 1 ? { ...s, status: 'done' } : s
              )
            );
          } else if (event.type === 'final') {
            setPost(event.post);
            setStatus('done');
          } else if (event.type === 'error') {
            setError(event.message);
            setStatus('error');
          }
        }
      }
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setStatus('error');
    }
  }, []);

  return { status, steps, post, error, submit, reset };
}

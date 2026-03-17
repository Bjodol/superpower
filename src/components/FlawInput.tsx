'use client';

import { useState } from 'react';

interface FlawInputProps {
  onSubmit: (flaw: string) => void;
  disabled?: boolean;
}

export function FlawInput({ onSubmit, disabled = false }: FlawInputProps) {
  const [value, setValue] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSubmit(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <label className="block text-sm font-medium text-gray-300 mb-2">
        What&apos;s your biggest personal flaw?
      </label>
      <textarea
        value={value}
        onChange={e => setValue(e.target.value)}
        disabled={disabled}
        maxLength={500}
        rows={3}
        placeholder="e.g. I overthink everything, I talk too much, I'm brutally honest..."
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500
                   focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none
                   disabled:opacity-50 disabled:cursor-not-allowed transition"
      />
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs text-gray-500">{value.length}/500</span>
        <button
          type="submit"
          disabled={disabled || value.trim().length === 0}
          className="px-6 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 active:scale-95
                     text-white font-semibold text-sm transition-all
                     disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Transform →
        </button>
      </div>
    </form>
  );
}

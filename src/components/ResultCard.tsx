'use client';

import { useState } from 'react';

interface ResultCardProps {
  post: string;
  onReset: () => void;
}

export function ResultCard({ post, onReset }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(post);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select text
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-sm">
          in
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Your LinkedIn Post</p>
          <p className="text-xs text-gray-500">Ready to share</p>
        </div>
      </div>

      <div className="whitespace-pre-wrap text-gray-200 text-sm leading-relaxed border-t border-white/5 pt-4">
        {post}
      </div>

      <div className="flex gap-3 mt-6 border-t border-white/5 pt-4">
        <button
          onClick={handleCopy}
          className="flex-1 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 active:scale-95
                     text-white font-semibold text-sm transition-all"
        >
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
        <button
          onClick={onReset}
          className="flex-1 py-2 rounded-xl border border-white/10 hover:bg-white/5 active:scale-95
                     text-gray-300 font-semibold text-sm transition-all"
        >
          Try Another Flaw
        </button>
      </div>
    </div>
  );
}

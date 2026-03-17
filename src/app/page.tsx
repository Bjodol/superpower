import { TransformShell } from '@/components/TransformShell';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0f] flex flex-col items-center px-4 py-16">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            AI-Powered Reframing
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-4">
            Your flaw is your{' '}
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              superpower
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            Type in a personal flaw. Watch AI transform it into a LinkedIn-worthy superhero origin story.
          </p>
        </div>

        <TransformShell />
      </div>
    </main>
  );
}

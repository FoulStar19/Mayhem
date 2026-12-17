import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface GameShellProps {
  title: string;
  timerText?: string;
  onRestart?: () => void;
  headerExtra?: ReactNode;
  children: ReactNode;
}

export function GameShell({
  title,
  timerText,
  onRestart,
  headerExtra,
  children,
}: GameShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Lobby
          </Link>
          <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        </div>

        <div className="flex items-center gap-3">
          {timerText && (
            <span className="font-mono text-sm px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
              {timerText}
            </span>
          )}
          {headerExtra}
          {onRestart && (
            <button
              onClick={onRestart}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              New Game
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6">
        {children}
      </main>
    </div>
  );
}
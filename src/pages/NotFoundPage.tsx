import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-extrabold text-indigo-400">404</h1>
      <p className="text-slate-400 mt-2">That game or page doesn't exist.</p>
      <Link
        to="/"
        className="mt-6 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium transition"
      >
        Back to Lobby
      </Link>
    </div>
  );
}
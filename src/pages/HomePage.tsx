import { Link } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { GAMES } from '../games/registry';

export function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main className="max-w-5xl mx-auto p-8">
        <header className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">Game Lobby</h1>
          <p className="text-slate-400 mt-2">A place for all board game lovers.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GAMES.map((game) => (
            <Link
              key={game.id}
              to={`/play/${game.id}`}
              className="group block rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-indigo-500 transition"
            >
              <span className="text-xs uppercase tracking-wider text-indigo-400 font-semibold">
                {game.category}
              </span>
              <h2 className="text-xl font-bold mt-2 group-hover:text-indigo-300 transition">
                {game.title}
              </h2>
              <p className="text-sm text-slate-400 mt-2">{game.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
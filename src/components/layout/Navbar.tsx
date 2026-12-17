import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950 px-6 py-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-white">
          Mayhem
        </Link>
        <span className="text-xs uppercase tracking-widest text-slate-400">
          Board & Puzzle Hub
        </span>
      </div>
    </nav>
  );
}
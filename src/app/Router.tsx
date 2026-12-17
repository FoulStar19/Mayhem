import { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { GAMES } from '../games/registry';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function Router() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center">
          Loading game...
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        {GAMES.map(({ id, component: GameComponent }) => (
          <Route key={id} path={`/play/${id}`} element={<GameComponent />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
import { lazy } from 'react';
import type { GameDefinition } from './types';

export const GAMES: GameDefinition[] = [
  {
    id: 'sudoku',
    title: 'Sudoku',
    description: 'Classic 9x9 logic puzzle with difficulty levels and conflict checks.',
    category: 'puzzle',
    component: lazy(() => import('./sudoku/SudokuGame.tsx')),
  },
];
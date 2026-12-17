import { solveBoard, shuffle } from './solver';
import type { Board } from './validator';

export type Difficulty = 'easy' | 'medium' | 'hard';

const CELLS_TO_REMOVE: Record<Difficulty, number> = {
  easy: 35,
  medium: 45,
  hard: 54,
};

export function generateSudoku(difficulty: Difficulty): { puzzle: Board; solution: Board } {
  const solution: Board = Array.from({ length: 9 }, () => Array(9).fill(0));
  solveBoard(solution);

  const puzzle: Board = solution.map((row) => [...row]);
  const positions = shuffle(Array.from({ length: 81 }, (_, i) => i));

  let removed = 0;
  const target = CELLS_TO_REMOVE[difficulty];

  for (const pos of positions) {
    if (removed >= target) break;
    const r = Math.floor(pos / 9);
    const c = pos % 9;
    puzzle[r][c] = 0;
    removed++;
  }

  return { puzzle, solution };
}
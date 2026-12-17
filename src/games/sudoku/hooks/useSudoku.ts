import { useState, useEffect, useCallback } from 'react';
import { generateSudoku, type Difficulty } from '../engine/generator';
import { isBoardSolved, type Board } from '../engine/validator';

export function useSudoku(initialDifficulty: Difficulty = 'easy') {
  const [difficulty, setDifficulty] = useState<Difficulty>(initialDifficulty);
  const [initialBoard, setInitialBoard] = useState<Board>([]);
  const [board, setBoard] = useState<Board>([]);
  const [solution, setSolution] = useState<Board>([]);
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [won, setWon] = useState(false);

  const startNewGame = useCallback((diff: Difficulty = difficulty) => {
    const { puzzle, solution: sol } = generateSudoku(diff);
    setInitialBoard(puzzle.map((r) => [...r]));
    setBoard(puzzle.map((r) => [...r]));
    setSolution(sol);
    setSelected(null);
    setWon(false);
  }, [difficulty]);

  useEffect(() => {
    startNewGame(difficulty);
  }, [difficulty, startNewGame]);

  const handleInput = useCallback(
    (num: number) => {
      if (!selected || won) return;
      const [r, c] = selected;
      if (initialBoard[r]?.[c] !== 0) return;

      setBoard((prev) => {
        const next = prev.map((row) => [...row]);
        next[r][c] = num;
        if (isBoardSolved(next, solution)) setWon(true);
        return next;
      });
    },
    [selected, won, initialBoard, solution]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '1' && e.key <= '9') handleInput(Number(e.key));
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') handleInput(0);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleInput]);

  return {
    difficulty,
    setDifficulty,
    initialBoard,
    board,
    selected,
    setSelected,
    won,
    startNewGame,
    handleInput,
  };
}
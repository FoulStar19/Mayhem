import { useEffect } from 'react';
import { GameShell } from '../../components/layout/GameShell';
import { useTimer } from '../../hooks/useTimer';
import type { Difficulty } from './engine/generator';
import { useSudoku } from './hooks/useSudoku';
import { Board } from './components/Board';
import { NumberPad } from './components/NumberPad';

export default function SudokuGame() {
  const {
    difficulty,
    setDifficulty,
    initialBoard,
    board,
    selected,
    setSelected,
    won,
    startNewGame,
    handleInput,
  } = useSudoku('easy');

  const timer = useTimer(true);

  useEffect(() => {
    if (won) timer.pause();
  }, [won, timer]);

  const handleRestart = () => {
    startNewGame(difficulty);
    timer.reset();
  };

  const handleDifficultyChange = (nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    timer.reset();
  };

  return (
    <GameShell
      title="Sudoku"
      timerText={timer.formatted}
      onRestart={handleRestart}
      headerExtra={
        <select
          value={difficulty}
          onChange={(e) => handleDifficultyChange(e.target.value as Difficulty)}
          className="bg-slate-800 text-sm rounded-lg px-3 py-1.5 border border-slate-700 cursor-pointer"
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      }
    >
      {won && (
        <div className="mb-4 px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-500 text-emerald-300 font-semibold">
          Puzzle Solved in {timer.formatted}!
        </div>
      )}

      <Board
        board={board}
        initialBoard={initialBoard}
        selected={selected}
        onSelectCell={(r, c) => setSelected([r, c])}
      />

      <NumberPad onInput={handleInput} />
    </GameShell>
  );
}
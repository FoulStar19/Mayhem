import { isValidMove, type Board as BoardType } from '../engine/validator';
import { Cell } from './Cell';

interface BoardProps {
  board: BoardType;
  initialBoard: BoardType;
  selected: [number, number] | null;
  onSelectCell: (row: number, col: number) => void;
}

export function Board({ board, initialBoard, selected, onSelectCell }: BoardProps) {
  return (
    <div className="grid grid-cols-9 border-2 border-slate-400 bg-slate-900 select-none">
      {board.map((row, r) =>
        row.map((val, c) => (
          <Cell
            key={`${r}-${c}`}
            value={val}
            row={r}
            col={c}
            isFixed={initialBoard[r]?.[c] !== 0}
            isSelected={selected?.[0] === r && selected?.[1] === c}
            hasConflict={val !== 0 && !isValidMove(board, r, c, val)}
            onSelect={() => onSelectCell(r, c)}
          />
        ))
      )}
    </div>
  );
}
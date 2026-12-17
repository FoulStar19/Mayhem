interface CellProps {
  value: number;
  row: number;
  col: number;
  isFixed: boolean;
  isSelected: boolean;
  hasConflict: boolean;
  onSelect: () => void;
}

export function Cell({
  value,
  row,
  col,
  isFixed,
  isSelected,
  hasConflict,
  onSelect,
}: CellProps) {
  const borderRight =
    (col + 1) % 3 === 0 && col !== 8
      ? 'border-r-2 border-r-slate-400'
      : 'border-r border-r-slate-700';
  const borderBottom =
    (row + 1) % 3 === 0 && row !== 8
      ? 'border-b-2 border-b-slate-400'
      : 'border-b border-b-slate-700';

  return (
    <button
      onClick={onSelect}
      className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-lg font-medium transition cursor-pointer
        ${borderRight} ${borderBottom}
        ${isSelected ? 'bg-indigo-600/40' : 'hover:bg-slate-800'}
        ${hasConflict ? 'text-rose-400 bg-rose-500/15' : isFixed ? 'text-slate-100 font-bold' : 'text-indigo-300'}
      `}
    >
      {value !== 0 ? value : ''}
    </button>
  );
}
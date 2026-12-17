interface NumberPadProps {
  onInput: (num: number) => void;
}

export function NumberPad({ onInput }: NumberPadProps) {
  return (
    <div className="mt-6 grid grid-cols-5 sm:grid-cols-10 gap-2">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <button
          key={num}
          onClick={() => onInput(num)}
          className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold transition cursor-pointer"
        >
          {num}
        </button>
      ))}
      <button
        onClick={() => onInput(0)}
        className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-sm text-slate-300 transition cursor-pointer"
      >
        Del
      </button>
    </div>
  );
}
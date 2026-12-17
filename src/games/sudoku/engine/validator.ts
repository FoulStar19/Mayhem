export type Board = number[][];

export function isValidMove(board: Board, row: number, col: number, num: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) return false;
    if (i !== row && board[i][col] === num) return false;
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;

  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === num) return false;
    }
  }

  return true;
}

export function isBoardSolved(board: Board, solution: Board): boolean {
  if (board.length === 0 || solution.length === 0) return false;
  return board.every((row, r) => row.every((val, c) => val === solution[r][c]));
}
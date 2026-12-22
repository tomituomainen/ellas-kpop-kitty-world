type Mark = 'X' | 'O';
export type TicCell = Mark | null;
export const emptyTicBoard = (): TicCell[] => Array<TicCell>(9).fill(null);

export function validTicBoard(value: unknown): value is TicCell[] {
  if (!Array.isArray(value) || value.length !== 9 || !value.every(cell => cell === null || cell === 'X' || cell === 'O')) return false;
  const crosses = value.filter(cell => cell === 'X').length;
  const noughts = value.filter(cell => cell === 'O').length;
  const winners = new Set(ticLines.filter(([a,b,c]) => value[a] && value[a] === value[b] && value[a] === value[c])
    .map(([index]) => value[index]));
  if (winners.size > 1) return false;
  return winners.has('X') ? crosses === noughts+1 : crosses === noughts;
}
export const ticLines = [
  [0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6],
] as const;

export function ticWin(board: readonly TicCell[]) {
  return ticLines.find(([a,b,c]) => board[a] && board[a] === board[b] && board[a] === board[c]);
}

function freeCells(board: readonly TicCell[]) {
  return board.flatMap((cell,index) => cell === null ? [index] : []);
}

function score(board: TicCell[], turn: Mark, depth: number): number {
  const win = ticWin(board);
  if (win) return board[win[0]] === 'O' ? 10-depth : depth-10;
  const choices = freeCells(board);
  if (!choices.length) return 0;
  const scores = choices.map(index => {
    board[index] = turn;
    const result = score(board,turn === 'O' ? 'X' : 'O',depth+1);
    board[index] = null;
    return result;
  });
  return turn === 'O' ? Math.max(...scores) : Math.min(...scores);
}

export function chooseTicMove(board: readonly TicCell[], random = Math.random) {
  if (ticWin(board)) return;
  const free = freeCells(board);
  if (!free.length) return;
  const next = [...board];
  for (const mark of ['O','X'] as const) {
    for (const index of free) {
      next[index] = mark;
      const win = ticWin(next);
      next[index] = null;
      if (win) return index;
    }
  }
  const choices = free.map(index => {
    next[index] = 'O';
    const value = score(next,'X',1);
    next[index] = null;
    return {index,value};
  }).sort((a,b) => b.value-a.value);
  // A weaker opening leaves room for a fork, while immediate wins and blocks stay reliable.
  if (free.length >= 4 && choices[0].value >= 0 && random() < .28) {
    const weaker = choices.find(choice => choice.value < choices[0].value);
    if (weaker) return weaker.index;
  }
  return choices[0].index;
}

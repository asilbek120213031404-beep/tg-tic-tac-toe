// All winning combinations
export const WIN_PATTERNS = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left col
  [1, 4, 7], // middle col
  [2, 5, 8], // right col
  [0, 4, 8], // diagonal
  [2, 4, 6], // anti-diagonal
];

/**
 * Check if there's a winner on the board.
 * Returns { winner: 'X'|'O', pattern: number[] } or null
 */
export function checkWinner(board) {
  for (const pattern of WIN_PATTERNS) {
    const [a, b, c] = pattern;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], pattern };
    }
  }
  return null;
}

/**
 * Check if the board is fully filled (draw condition).
 */
export function checkDraw(board) {
  return board.every((cell) => cell !== null);
}

/**
 * Returns an empty 9-cell board.
 */
export function createEmptyBoard() {
  return Array(9).fill(null);
}

/**
 * Format seconds into MM:SS string.
 */
export function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Format a date to a readable string.
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

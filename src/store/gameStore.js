import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { checkWinner, checkDraw, createEmptyBoard } from '../utils/gameLogic';

const useGameStore = create(
  persist(
    (set, get) => ({
      // ── Board state ──────────────────────────────────────────
      board: createEmptyBoard(),
      currentPlayer: 'X',
      winner: null,         // null | 'X' | 'O' | 'draw'
      winPattern: null,     // winning cell indices
      moves: 0,
      gameStarted: false,
      gameOver: false,

      // ── Timer (seconds, managed externally via useTimer hook) ─
      timerSeconds: 0,

      // ── Statistics (persisted) ────────────────────────────────
      statistics: {
        totalGames: 0,
        xWins: 0,
        oWins: 0,
        draws: 0,
      },

      // ── Match history (persisted) ─────────────────────────────
      matchHistory: [],

      // ── Actions ───────────────────────────────────────────────

      /**
       * Make a move at the given cell index.
       * Returns true if move was valid.
       */
      makeMove: (index, timerSeconds) => {
        const { board, currentPlayer, gameOver } = get();
        if (gameOver || board[index] !== null) return false;

        const newBoard = [...board];
        newBoard[index] = currentPlayer;

        const winResult = checkWinner(newBoard);
        const isDraw = !winResult && checkDraw(newBoard);

        set({
          board: newBoard,
          moves: get().moves + 1,
          currentPlayer: currentPlayer === 'X' ? 'O' : 'X',
          winner: winResult ? winResult.winner : isDraw ? 'draw' : null,
          winPattern: winResult ? winResult.pattern : null,
          gameOver: !!(winResult || isDraw),
          gameStarted: true,
        });

        // If game ended, save stats
        if (winResult || isDraw) {
          const finalWinner = winResult ? winResult.winner : 'draw';
          get().saveMatch(finalWinner, get().moves, timerSeconds ?? 0);
        }

        return true;
      },

      /**
       * Restart the current match (keep scores intact).
       */
      restartGame: () => {
        set({
          board: createEmptyBoard(),
          currentPlayer: 'X',
          winner: null,
          winPattern: null,
          moves: 0,
          gameStarted: false,
          gameOver: false,
          timerSeconds: 0,
        });
      },

      /**
       * Full reset — same as restart.
       */
      resetGame: () => {
        set({
          board: createEmptyBoard(),
          currentPlayer: 'X',
          winner: null,
          winPattern: null,
          moves: 0,
          gameStarted: false,
          gameOver: false,
          timerSeconds: 0,
        });
      },

      /**
       * Save a completed match to history and update statistics.
       */
      saveMatch: (winner, moves, duration) => {
        const { statistics, matchHistory } = get();

        const newStats = { ...statistics, totalGames: statistics.totalGames + 1 };
        if (winner === 'X') newStats.xWins++;
        else if (winner === 'O') newStats.oWins++;
        else newStats.draws++;

        const match = {
          id: Date.now(),
          winner,
          moves,
          duration,
          date: new Date().toISOString(),
        };

        set({
          statistics: newStats,
          matchHistory: [match, ...matchHistory].slice(0, 20), // keep last 20
        });
      },

      /**
       * Sync timer seconds from hook into store (optional use).
       */
      setTimerSeconds: (s) => set({ timerSeconds: s }),

      /**
       * Clear all statistics and history.
       */
      clearStats: () => {
        set({
          statistics: { totalGames: 0, xWins: 0, oWins: 0, draws: 0 },
          matchHistory: [],
        });
      },
    }),
    {
      name: 'tg-tictactoe-storage',
      partialize: (state) => ({
        statistics: state.statistics,
        matchHistory: state.matchHistory,
      }),
    }
  )
);

export default useGameStore;

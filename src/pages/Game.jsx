import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import GameBoard from '../components/GameBoard';
import Button from '../components/Button';
import Modal from '../components/Modal';
import useGameStore from '../store/gameStore';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/gameLogic';
import clsx from 'clsx';

// ── Confetti particle ────────────────────────────────────────────────────────
const COLORS = ['#229ED9', '#6C63FF', '#22C55E', '#F59E0B', '#EF4444', '#F8FAFC'];

function ConfettiPiece({ x, color, delay }) {
  const duration = 2.5 + Math.random() * 1.5;
  const rotation = Math.random() * 720 - 360;
  return (
    <motion.div
      className={clsx('absolute', 'top-0', 'w-2.5', 'h-2.5', 'rounded-sm', 'pointer-events-none')}
      style={{ left: `${x}%`, backgroundColor: color }}
      initial={{ y: -20, opacity: 1, rotate: 0, x: 0 }}
      animate={{
        y: ['0%', '120vh'],
        opacity: [1, 1, 0],
        rotate: rotation,
        x: [0, (Math.random() - 0.5) * 150],
      }}
      transition={{ duration, delay, ease: 'easeIn' }}
    />
  );
}

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 0.6,
  }));

  return (
    <div className={clsx('fixed', 'inset-0', 'overflow-hidden', 'pointer-events-none', 'z-50')}>
      {pieces.map((p) => (
        <ConfettiPiece key={p.id} x={p.x} color={p.color} delay={p.delay} />
      ))}
    </div>
  );
}

// ── Emoji Reaction ────────────────────────────────────────────────────────────
const EMOJIS = ['😀', '🔥', '😎', '😂', '😱'];

function FloatingEmoji({ emoji, onDone }) {
  return (
    <motion.div
      className={clsx('fixed', 'bottom-28', 'left-1/2', '-translate-x-1/2', 'text-4xl', 'pointer-events-none', 'z-40')}
      initial={{ y: 0, opacity: 1, scale: 1 }}
      animate={{ y: -120, opacity: 0, scale: 1.4 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
      onAnimationComplete={onDone}
    >
      {emoji}
    </motion.div>
  );
}

// ── Player card ───────────────────────────────────────────────────────────────
function PlayerCard({ player, isActive, isWinner }) {
  const isX = player === 'X';
  const color = isX ? '#229ED9' : '#6C63FF';
  const avatar = isX ? '🎮' : '🕹️';

  return (
    <motion.div
      className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-[16px] transition-all duration-300
        ${isActive
          ? 'bg-white/10 border border-white/20'
          : 'bg-white/4 border border-white/6'
        }
        ${isWinner ? 'ring-2' : ''}
      `}
      style={{
        '--tw-ring-color': color,
        boxShadow: isActive ? `0 0 18px ${color}35, 0 0 36px ${color}18` : 'none',
      }}
      animate={{ scale: isActive ? 1.04 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    >
      {/* Avatar */}
      <div
        className={clsx('w-10', 'h-10', 'rounded-[12px]', 'flex', 'items-center', 'justify-center', 'text-xl')}
        style={{ background: `${color}20`, border: `1.5px solid ${color}40` }}
      >
        {avatar}
      </div>
      {/* Symbol */}
      <div className={clsx('flex', 'items-center', 'gap-1')}>
        <span
          className={clsx('text-lg', 'font-bold')}
          style={{ color }}
        >
          {player}
        </span>
        {isActive && (
          <motion.div
            className={clsx('w-1.5', 'h-1.5', 'rounded-full')}
            style={{ background: color }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </div>
      <span className={clsx('text-[11px]', 'text-white/40', 'font-medium')}>
        {isActive ? 'Your turn' : 'Waiting'}
      </span>
    </motion.div>
  );
}

// ── Result Modal content ──────────────────────────────────────────────────────
function ResultModal({ winner, moves, duration, onPlayAgain, onHome }) {
  const isDraw = winner === 'draw';
  const isX = winner === 'X';

  return (
    <div className={clsx('p-6', 'flex', 'flex-col', 'items-center', 'gap-5')}>
      {/* Trophy / Draw icon */}
      <motion.div
        className="text-6xl"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
      >
        {isDraw ? '🤝' : '🏆'}
      </motion.div>

      {/* Winner text */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className={clsx('text-2xl', 'font-bold', 'text-white', 'mb-1')}>
          {isDraw ? "It's a Draw!" : `Player ${winner} Wins!`}
        </h2>
        <p className={clsx('text-white/40', 'text-sm')}>
          {isDraw ? 'Great match from both players' : `Congratulations, Player ${winner}! 🎉`}
        </p>
      </motion.div>

      {/* Stats row */}
      <motion.div
        className={clsx('w-full', 'grid', 'grid-cols-2', 'gap-3')}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {[
          { label: 'Total Moves', value: moves, icon: '🎯' },
          { label: 'Duration', value: formatTime(duration), icon: '⏱️' },
        ].map((s) => (
          <div key={s.label} className={clsx('glass', 'rounded-[14px]', 'p-3', 'text-center')}>
            <div className={clsx('text-xl', 'mb-0.5')}>{s.icon}</div>
            <div className={clsx('text-lg', 'font-bold', 'text-white')}>{s.value}</div>
            <div className={clsx('text-[11px]', 'text-white/40')}>{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Actions */}
      <motion.div
        className={clsx('w-full', 'flex', 'flex-col', 'gap-2.5')}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Button variant="primary" size="lg" fullWidth onClick={onPlayAgain} icon="🔄">
          Play Again
        </Button>
        <Button variant="secondary" fullWidth onClick={onHome} icon="🏠">
          Return Home
        </Button>
      </motion.div>
    </div>
  );
}

// ── Main Game Page ────────────────────────────────────────────────────────────
export default function Game() {
  const navigate = useNavigate();
  const {
    board, currentPlayer, winner, winPattern, moves, gameOver,
    makeMove, restartGame, resetGame,
  } = useGameStore();

  const { seconds, isRunning, start, pause, reset: resetTimer } = useTimer();
  const [showModal, setShowModal] = useState(false);
  const [floatingEmoji, setFloatingEmoji] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Start timer on first move
  useEffect(() => {
    if (moves === 1 && !isRunning) start();
  }, [moves, isRunning, start]);

  // Handle game over
  useEffect(() => {
    if (gameOver) {
      pause();
      if (winner !== 'draw') setShowConfetti(true);
      const t = setTimeout(() => {
        setShowModal(true);
        setShowConfetti(false);
      }, 900);
      return () => clearTimeout(t);
    }
  }, [gameOver, winner, pause]);

  const handleCellClick = useCallback((index) => {
    makeMove(index, seconds);
  }, [makeMove, seconds, board]);

  const handlePlayAgain = () => {
    setShowModal(false);
    restartGame();
    resetTimer();
  };

  const handleHome = () => {
    setShowModal(false);
    resetGame();
    resetTimer();
    navigate('/home');
  };

  const handleRestart = () => {
    restartGame();
    resetTimer();
    setShowModal(false);
  };

  const handleEmojiReact = (emoji) => {
    setFloatingEmoji(emoji);
  };

  const turnLabel = gameOver
    ? winner === 'draw' ? "It's a Draw!" : `Player ${winner} Wins! 🏆`
    : `Player ${currentPlayer}'s Turn`;

  return (
    <div className={clsx('min-h-dvh', 'bg-[#0F172A]', 'flex', 'flex-col', 'relative', 'overflow-hidden')}>
      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && <Confetti key="confetti" />}
      </AnimatePresence>

      {/* Floating emoji */}
      <AnimatePresence>
        {floatingEmoji && (
          <FloatingEmoji
            key={floatingEmoji + Date.now()}
            emoji={floatingEmoji}
            onDone={() => setFloatingEmoji(null)}
          />
        )}
      </AnimatePresence>

      {/* Ambient */}
      <div className={clsx('absolute', 'inset-0', 'pointer-events-none', 'overflow-hidden')}>
        <motion.div
          className={clsx('absolute', 'top-[-20%]', 'left-[-20%]', 'w-[60%]', 'h-[60%]', 'rounded-full', 'blur-[100px]')}
          animate={{
            backgroundColor: currentPlayer === 'X'
              ? 'rgba(34,158,217,0.06)'
              : 'rgba(108,99,255,0.06)',
          }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className={clsx('flex', 'flex-col', 'flex-1', 'px-4', 'safe-top', 'safe-bottom', 'relative', 'z-10', 'max-w-[430px]', 'mx-auto', 'w-full')}>

        {/* Header */}
        <div className={clsx('flex', 'items-center', 'justify-between', 'py-3')}>
          <button
            onClick={handleHome}
            className={clsx('w-9', 'h-9', 'glass', 'rounded-[12px]', 'flex', 'items-center', 'justify-center', 'text-white/60', 'hover:text-white/90', 'transition-colors', 'touch-manipulation')}
          >
            ←
          </button>
          <div className={clsx('glass', 'rounded-full', 'px-4', 'py-1.5', 'flex', 'items-center', 'gap-2')}>
            <span className={clsx('text-white/40', 'text-xs')}>⏱</span>
            <span className={clsx('text-white/80', 'text-sm', 'font-mono', 'font-semibold')}>
              {formatTime(seconds)}
            </span>
          </div>
          <button
            onClick={handleRestart}
            className={clsx('w-9', 'h-9', 'glass', 'rounded-[12px]', 'flex', 'items-center', 'justify-center', 'text-white/60', 'hover:text-white/90', 'transition-colors', 'touch-manipulation')}
          >
            ↺
          </button>
        </div>

        {/* Players row */}
        <div className={clsx('flex', 'items-center', 'gap-3', 'mt-1', 'mb-4')}>
          <div className="flex-1">
            <PlayerCard
              player="X"
              isActive={!gameOver && currentPlayer === 'X'}
              isWinner={winner === 'X'}
            />
          </div>

          {/* VS divider */}
          <div className={clsx('flex', 'flex-col', 'items-center', 'gap-1', 'shrink-0')}>
            <div className={clsx('text-white/30', 'text-xs', 'font-bold', 'tracking-widest')}>VS</div>
            <div className={clsx('glass', 'rounded-full', 'px-2', 'py-0.5')}>
              <span className={clsx('text-white/40', 'text-[10px]', 'font-medium')}>{moves}</span>
            </div>
          </div>

          <div className="flex-1">
            <PlayerCard
              player="O"
              isActive={!gameOver && currentPlayer === 'O'}
              isWinner={winner === 'O'}
            />
          </div>
        </div>

        {/* Turn indicator */}
        <motion.div
          className="mb-4"
          key={currentPlayer + String(gameOver)}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className={`
            glass rounded-[16px] py-3 px-5 text-center
            ${gameOver && winner !== 'draw' ? 'border-[#22C55E]/30' : 'border-white/8'}
            border
          `}
            style={{
              boxShadow: !gameOver
                ? `0 0 20px ${currentPlayer === 'X' ? 'rgba(34,158,217,0.12)' : 'rgba(108,99,255,0.12)'}`
                : gameOver && winner !== 'draw'
                ? 'none'
                : 'none',
            }}
          >
            <div className={clsx('flex', 'items-center', 'justify-center', 'gap-2')}>
              {!gameOver && (
                <motion.div
                  className={`w-2 h-2 rounded-full ${currentPlayer === 'X' ? 'bg-[#229ED9]' : 'bg-[#6C63FF]'}`}
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                />
              )}
              <span className={clsx('text-white/85', 'font-semibold', 'text-sm')}>{turnLabel}</span>
            </div>
          </div>
        </motion.div>

        {/* Board */}
        <div className={clsx('flex-1', 'flex', 'items-center', 'justify-center')}>
          <div className="w-full">
            <GameBoard
              board={board}
              winPattern={winPattern}
              onCellClick={handleCellClick}
              disabled={gameOver}
            />
          </div>
        </div>

        {/* Move counter */}
        <div className={clsx('flex', 'justify-center', 'gap-6', 'mt-3', 'mb-3')}>
          {[
            { label: 'Moves', value: moves },
            { label: 'Remaining', value: 9 - moves },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className={clsx('text-white/80', 'font-bold', 'text-base')}>{s.value}</div>
              <div className={clsx('text-white/30', 'text-[10px]', 'uppercase', 'tracking-wide')}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Emoji bar */}
        <div className={clsx('glass', 'rounded-[16px]', 'py-3', 'px-4', 'flex', 'items-center', 'justify-around', '')}>
          {EMOJIS.map((e) => (
            <motion.button
              key={e}
              className={clsx('text-2xl', 'touch-manipulation', 'no-select')}
              whileTap={{ scale: 0.75 }}
              whileHover={{ scale: 1.25 }}
              transition={{ type: 'spring', stiffness: 500, damping: 20 }}
              onClick={() => handleEmojiReact(e)}
            >
              {e}
            </motion.button>
          ))}
        </div>

        {/* Bottom actions */}
        <div className={clsx('flex', 'gap-2.5', 'pb-2 mb-10 mt-5')}>
          <Button variant="secondary" size="sm" fullWidth onClick={handleRestart} icon="↺">
            Restart
          </Button>
          <Button variant="ghost" size="sm" fullWidth onClick={handleHome} icon="🏠">
            Home
          </Button>
        </div>

      </div>

      {/* Result Modal */}
      <Modal isOpen={showModal}>
        <ResultModal
          winner={winner}
          moves={moves}
          duration={seconds}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
        />
      </Modal>
    </div>
  );
}

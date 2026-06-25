import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import Statistics from '../components/Statistics';
import useGameStore from '../store/gameStore';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export default function Home() {
  const navigate = useNavigate();
  const { resetGame, statistics } = useGameStore();
  const [showStats, setShowStats] = useState(false);

  const handleStartGame = () => {
    resetGame();
    navigate('/game');
  };

  return (
    <motion.div
      className="min-h-dvh bg-[#0F172A] flex flex-col relative overflow-hidden"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-15%] right-[-15%] w-[55%] h-[55%] rounded-full bg-[#229ED9]/6 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#6C63FF]/6 blur-[100px]" />
      </div>

      <div className="flex flex-col flex-1 px-4 safe-top safe-bottom relative z-10">

        {/* Header */}
        <motion.div
          className="flex items-center justify-between py-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 glass rounded-[10px] flex items-center justify-center">
              <span className="text-xs font-bold text-gradient-blue">TG</span>
            </div>
            <span className="text-white/60 text-sm font-medium">Mini App</span>
          </div>
          {statistics.totalGames > 0 && (
            <div className="glass px-3 py-1.5 rounded-full text-xs text-white/60">
              {statistics.totalGames} matches
            </div>
          )}
        </motion.div>

        {/* Hero */}
        <div className="flex flex-col items-center mt-6 mb-8 gap-5">
          {/* Logo */}
          <motion.div
            className="relative"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.15 }}
          >
            <div className="absolute inset-[-12px] rounded-[36px] bg-linear-to-br from-[#229ED9]/15 to-[#6C63FF]/15 blur-2xl" />
            <motion.div
              className="relative w-28 h-28 glass rounded-[32px] flex items-center justify-center neo-shadow border border-white/10"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="grid grid-cols-3 gap-1.5 p-3.5 w-full h-full">
                {[
                  { v: 'X', w: true }, { v: 'O', w: false }, { v: 'X', w: false },
                  { v: 'O', w: false }, { v: 'X', w: true }, { v: 'O', w: false },
                  { v: 'O', w: false }, { v: 'X', w: false }, { v: 'X', w: true },
                ].map((s, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-center rounded-[6px] text-xs font-bold transition-all
                      ${s.v === 'X' ? 'text-[#229ED9]' : 'text-[#6C63FF]'}
                      ${s.w ? 'bg-white/15 scale-110' : 'bg-white/5'}`}
                  >
                    {s.v}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h1 className="text-[32px] font-bold text-gradient-blue leading-tight tracking-tight">
              TG Tic Tac Toe
            </h1>
            <p className="text-white/45 text-sm mt-1.5 font-medium">
              Play with your friend on the same device
            </p>
          </motion.div>
        </div>

        {/* Actions */}
        <motion.div
          className="flex flex-col gap-3 mb-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleStartGame}
            icon={<span className="text-lg">🎮</span>}
          >
            Start Game
          </Button>
          <Button
            variant="secondary"
            size="lg"
            fullWidth
            onClick={() => setShowStats(!showStats)}
            icon={<span className="text-lg">📊</span>}
          >
            {showStats ? 'Hide Statistics' : 'View Statistics'}
          </Button>
        </motion.div>

        {/* Quick stats row */}
        {statistics.totalGames > 0 && (
          <motion.div
            className="grid grid-cols-4 gap-2 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[
              { label: 'Played', value: statistics.totalGames, color: 'text-white' },
              { label: 'X Wins', value: statistics.xWins, color: 'text-[#229ED9]' },
              { label: 'O Wins', value: statistics.oWins, color: 'text-[#6C63FF]' },
              { label: 'Draws', value: statistics.draws, color: 'text-[#F59E0B]' },
            ].map((s) => (
              <div key={s.label} className="glass rounded-[14px] py-3 px-2 text-center">
                <div className={`text-lg font-bold ${s.color}`}>{s.value}</div>
                <div className="text-[10px] text-white/40 mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        )}

        {/* Statistics section */}
        <AnimatePresence>
          {showStats && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <Statistics />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rules card */}
        <motion.div
          className="mt-auto pt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-4 mb-2">
            <div className="flex items-start gap-3">
              <span className="text-2xl">📖</span>
              <div>
                <h4 className="text-white/80 font-semibold text-sm mb-1">How to Play</h4>
                <p className="text-white/40 text-xs leading-relaxed">
                  Take turns placing X and O on the 3×3 grid. First to connect
                  three symbols in a row, column, or diagonal wins!
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </motion.div>
  );
}

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function FloatingSymbol({ symbol, style, delay }) {
  return (
    <motion.div
      className={`absolute text-4xl font-bold select-none pointer-events-none ${
        symbol === 'X' ? 'text-[#229ED9]/20' : 'text-[#6C63FF]/20'
      }`}
      style={style}
      animate={{
        y: [0, -20, 0],
        rotate: [0, symbol === 'X' ? 15 : -15, 0],
        opacity: [0.15, 0.35, 0.15],
      }}
      transition={{ duration: 3.5, repeat: Infinity, delay, ease: 'easeInOut' }}
    >
      {symbol}
    </motion.div>
  );
}

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/home'), 2800);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-dvh bg-[#0F172A] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-[#229ED9]/8 blur-[80px]" />
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full bg-[#6C63FF]/8 blur-[80px]" />
      </div>

      {/* Floating symbols */}
      <FloatingSymbol symbol="X" style={{ top: '12%', left: '8%' }} delay={0} />
      <FloatingSymbol symbol="O" style={{ top: '18%', right: '10%' }} delay={0.5} />
      <FloatingSymbol symbol="X" style={{ bottom: '22%', left: '12%' }} delay={1} />
      <FloatingSymbol symbol="O" style={{ bottom: '15%', right: '8%' }} delay={0.8} />
      <FloatingSymbol symbol="X" style={{ top: '45%', left: '4%' }} delay={1.5} />
      <FloatingSymbol symbol="O" style={{ top: '40%', right: '5%' }} delay={0.3} />

      {/* Main content */}
      <motion.div
        className="flex flex-col items-center gap-6 z-10"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22, duration: 0.7 }}
      >
        {/* Logo */}
        <motion.div
          className="relative"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Outer glow ring */}
          <div className="absolute inset-[-8px] rounded-[32px] bg-gradient-to-br from-[#229ED9]/20 to-[#6C63FF]/20 blur-xl" />

          {/* Logo card */}
          <div className="relative w-24 h-24 glass rounded-[28px] flex items-center justify-center neo-shadow">
            {/* 3x3 mini grid */}
            <div className="grid grid-cols-3 gap-1 p-3 w-full h-full">
              {['X','O','X','O','X','O','X','O','X'].map((s, i) => (
                <div
                  key={i}
                  className={`flex items-center justify-center rounded-[4px] text-[10px] font-bold
                    ${s === 'X' ? 'text-[#229ED9]' : 'text-[#6C63FF]'}
                    ${i === 4 ? 'bg-white/10' : ''}`}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h1 className="text-4xl font-bold text-gradient-blue tracking-tight">
            TG Tic Tac Toe
          </h1>
          <p className="text-white/40 text-sm mt-1 font-medium tracking-wide">
            Telegram Mini App
          </p>
        </motion.div>

        {/* Loader dots */}
        <motion.div
          className="flex gap-2 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-[#229ED9]"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom branding */}
      <motion.div
        className="absolute bottom-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-white/20 text-xs font-medium">
          Local Multiplayer · Same Device
        </p>
      </motion.div>
    </div>
  );
}

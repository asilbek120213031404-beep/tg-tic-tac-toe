import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

function XSymbol() {
  return (
    <motion.svg
      viewBox="0 0 60 60"
      className={clsx('w-full', 'h-full', 'x-symbol')}
      initial="hidden"
      animate="visible"
    >
      <motion.line
        x1="12" y1="12" x2="48" y2="48"
        stroke="#229ED9"
        strokeWidth="5"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } },
        }}
      />
      <motion.line
        x1="48" y1="12" x2="12" y2="48"
        stroke="#229ED9"
        strokeWidth="5"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 1, transition: { duration: 0.25, ease: 'easeOut', delay: 0.1 } },
        }}
      />
    </motion.svg>
  );
}

function OSymbol() {
  return (
    <motion.svg
      viewBox="0 0 60 60"
      className={clsx('w-full', 'h-full', 'o-symbol')}
      initial="hidden"
      animate="visible"
    >
      <motion.circle
        cx="30" cy="30" r="18"
        stroke="#6C63FF"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: { pathLength: 1, opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
        }}
      />
    </motion.svg>
  );
}

export default function Cell({ value, index, onClick, isWinCell, disabled }) {
  const isEmpty = value === null;

  return (
    <motion.button
      onClick={() => !disabled && !value && onClick(index)}
      disabled={disabled || !!value}
      className={`
        relative flex items-center justify-center
        w-full h-full rounded-[16px]
        no-select touch-manipulation
        transition-all duration-200
        ${isEmpty && !disabled
          ? 'glass cursor-pointer hover:border-white/20 active:scale-95'
          : 'glass cursor-default'
        }
        ${isWinCell
          ? value === 'X'
            ? 'bg-[#229ED9]/20 border-[#229ED9]/60 glow-blue'
            : 'bg-[#6C63FF]/20 border-[#6C63FF]/60 glow-purple'
          : 'border-white/8'
        }
        border
      `}
      whileTap={isEmpty && !disabled ? { scale: 0.93 } : {}}
      whileHover={isEmpty && !disabled ? { borderColor: 'rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.04)' } : {}}
    >
      {/* Win cell shimmer */}
      {isWinCell && (
        <motion.div
          className={`absolute inset-0 rounded-[16px] ${value === 'X' ? 'bg-[#229ED9]/10' : 'bg-[#6C63FF]/10'}`}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Symbol */}
      <div className={clsx('w-[55%]', 'h-[55%]', 'relative', 'z-10')}>
        <AnimatePresence>
          {value === 'X' && (
            <motion.div
              key="x"
              className={clsx('w-full', 'h-full')}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <XSymbol />
            </motion.div>
          )}
          {value === 'O' && (
            <motion.div
              key="o"
              className={clsx('w-full', 'h-full')}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <OSymbol />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Hover ghost */}
      {isEmpty && !disabled && (
        <div className={clsx('absolute', 'inset-0', 'flex', 'items-center', 'justify-center', 'opacity-0', 'hover:opacity-20', 'transition-opacity', 'rounded-[16px]')}>
          <div className={clsx('w-[40%]', 'h-[40%]')} />
        </div>
      )}
    </motion.button>
  );
}

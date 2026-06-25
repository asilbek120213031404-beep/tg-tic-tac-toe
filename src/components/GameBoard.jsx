import { motion } from 'framer-motion';
import Cell from './Cell';
import clsx from 'clsx';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const cellVariants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 22 } },
};

export default function GameBoard({ board, winPattern, onCellClick, disabled }) {
  return (
    <motion.div
      className={clsx('w-full', 'max-w-[270px]', 'mx-auto', 'p-1')}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className={clsx('grid', 'grid-cols-3', 'gap-3')}>
        {board.map((cell, i) => (
          <motion.div key={i} variants={cellVariants} className={clsx('aspect-square', 'w-full')}>
            <Cell
              value={cell}
              index={i}
              onClick={onCellClick}
              isWinCell={winPattern?.includes(i)}
              disabled={disabled}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

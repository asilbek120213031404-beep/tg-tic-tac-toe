import { motion } from 'framer-motion';

/**
 * variant: 'glass' | 'surface' | 'stat'
 */
export default function Card({ children, className = '', variant = 'glass', onClick, animate = true }) {
  const variants = {
    glass: 'glass rounded-[20px] neo-shadow',
    surface: 'bg-[#1E293B] rounded-[20px] border border-white/8 neo-shadow',
    stat: 'glass rounded-[16px] border border-white/10',
  };

  const Wrapper = animate ? motion.div : 'div';
  const animProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { type: 'spring', stiffness: 300, damping: 24 },
      }
    : {};

  return (
    <Wrapper
      className={`${variants[variant]} ${className} ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      {...(animate && onClick
        ? { whileTap: { scale: 0.98 }, whileHover: { scale: 1.01 } }
        : {})}
      {...animProps}
    >
      {children}
    </Wrapper>
  );
}

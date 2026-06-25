import { motion } from 'framer-motion';

/**
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * size: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  icon,
  fullWidth = false,
}) {
  const base =
    'relative inline-flex items-center justify-center gap-2 font-semibold rounded-[18px] no-select touch-manipulation transition-colors focus:outline-none overflow-hidden';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3.5 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variants = {
    primary:
      'bg-gradient-to-r from-[#229ED9] to-[#6C63FF] text-white shadow-lg shadow-blue-900/30 hover:shadow-blue-600/40',
    secondary:
      'glass text-[#F8FAFC] border border-white/10 hover:border-white/20 hover:bg-white/10',
    ghost:
      'bg-transparent text-[#229ED9] hover:bg-[#229ED9]/10 border border-[#229ED9]/30',
    danger:
      'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/30',
  };

  const disabledStyle = 'opacity-40 pointer-events-none cursor-not-allowed';

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${base}
        ${sizes[size]}
        ${variants[variant]}
        ${disabled ? disabledStyle : ''}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {/* Shimmer overlay for primary */}
      {variant === 'primary' && !disabled && (
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '200%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

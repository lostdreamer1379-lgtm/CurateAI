import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@lib/cn';
import LoadingSpinner from './LoadingSpinner';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface GlassButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart'> {
  children: ReactNode;
  variant?: 'primary' | 'ghost' | 'danger';
  isLoading?: boolean;
  isSuccess?: boolean;
  fullWidth?: boolean;
}

export default function GlassButton({
  children,
  variant = 'primary',
  isLoading = false,
  isSuccess = false,
  fullWidth = false,
  disabled,
  className,
  onClick,
  ...rest
}: GlassButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (!disabled && !isLoading) {
      const rect = event.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const ripple: Ripple = {
        id: Date.now(),
        x: event.clientX - rect.left - size / 2,
        y: event.clientY - rect.top - size / 2,
        size,
      };
      setRipples((prev) => [...prev, ripple]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
      }, 650);
    }
    onClick?.(event);
  }

  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      onClick={handleClick}
      className={cn(
        variant === 'primary' && 'btn-primary',
        variant === 'ghost' && 'btn-ghost',
        variant === 'danger' &&
          'relative inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 font-semibold text-white bg-danger shadow-[0_0_24px_rgba(239,68,68,0.35)] transition-all duration-300 ease-premium hover:shadow-[0_0_48px_rgba(239,68,68,0.5)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none',
        fullWidth && 'w-full',
        'relative overflow-hidden select-none',
        className
      )}
      {...rest}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute rounded-full bg-white/30 animate-[ripple_0.65s_ease-out]"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}

      <span className="relative inline-flex items-center justify-center gap-2">
        <AnimatePresence mode="wait" initial={false}>
          {isSuccess ? (
            <motion.span
              key="success"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2"
            >
              <Check size={18} strokeWidth={2.5} />
              Added
            </motion.span>
          ) : isLoading ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2"
            >
              <LoadingSpinner size={16} />
              Saving…
            </motion.span>
          ) : (
            <motion.span
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2"
            >
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}

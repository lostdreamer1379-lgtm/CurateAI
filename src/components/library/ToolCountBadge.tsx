import { motion } from 'framer-motion';
import { cn } from '@lib/cn';

interface ToolCountBadgeProps {
  count: number;
  className?: string;
  pulse?: boolean;
}

export default function ToolCountBadge({ count, className, pulse = false }: ToolCountBadgeProps) {
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.85, opacity: 0.6 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'inline-flex min-w-[1.5rem] items-center justify-center rounded-full border border-glass-border bg-glass px-2 py-0.5 text-xs font-medium tabular-nums text-text-secondary',
        pulse && 'animate-pulse',
        className
      )}
    >
      {count}
    </motion.span>
  );
}

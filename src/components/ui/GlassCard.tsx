import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@lib/cn';

interface GlassCardProps {
  children: ReactNode;
  hoverLift?: boolean;
  glow?: boolean;
  /** Enables Framer Motion's layout animation so height/position changes (e.g. an inline dropdown expanding) animate smoothly instead of snapping. */
  layout?: boolean;
  className?: string;
  id?: string;
}

export default function GlassCard({
  children,
  hoverLift = false,
  glow = false,
  layout = false,
  className,
  id,
}: GlassCardProps) {
  return (
    <motion.div
      id={id}
      layout={layout}
      whileHover={hoverLift ? { y: -4, scale: 1.005 } : undefined}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn('glass-panel rounded-3xl', glow && 'glow-border', className)}
    >
      {children}
    </motion.div>
  );
}

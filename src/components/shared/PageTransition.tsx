import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { pageTransition } from '@animations/variants';

interface PageTransitionProps {
  children: ReactNode;
}

/** Wraps a page's content in the app-wide crossfade/rise transition. */
export default function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full"
    >
      {children}
    </motion.div>
  );
}

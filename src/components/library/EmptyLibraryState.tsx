import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@constants/routes';
import GlassButton from '@components/ui/GlassButton';

export default function EmptyLibraryState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel mx-auto flex max-w-lg flex-col items-center rounded-3xl px-8 py-16 text-center"
    >
      <motion.span
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-accent-gradient shadow-glow"
      >
        <Sparkles size={28} className="text-white" />
      </motion.span>
      <h2 className="font-display text-xl font-medium text-text-primary">Your vault is waiting.</h2>
      <p className="mt-2 max-w-xs text-sm text-text-secondary">
        Every great collection starts with a single discovery.
      </p>
      <Link to={ROUTES.HOME} className="mt-7">
        <GlassButton type="button">Add Your First Tool</GlassButton>
      </Link>
    </motion.div>
  );
}

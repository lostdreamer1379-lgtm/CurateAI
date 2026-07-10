import { motion } from 'framer-motion';
import { FolderOpen, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@constants/routes';

interface EmptyFolderStateProps {
  /** When provided, shows a "+ Add Tool" shortcut that preselects this category on Home. */
  categoryId?: string;
}

export default function EmptyFolderState({ categoryId }: EmptyFolderStateProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center py-10 text-center"
    >
      <FolderOpen size={28} className="mb-3 text-text-tertiary" />
      <p className="text-sm text-text-secondary">No tools inside this folder yet.</p>
      {categoryId && (
        <button
          type="button"
          onClick={() => navigate(`${ROUTES.HOME}?category=${categoryId}`)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-glass-border bg-glass px-4 py-2 text-xs font-medium text-accent transition-all duration-200 hover:border-accent/40 hover:bg-accent-soft"
        >
          <Plus size={14} strokeWidth={2.5} />
          Add Tool
        </button>
      )}
    </motion.div>
  );
}

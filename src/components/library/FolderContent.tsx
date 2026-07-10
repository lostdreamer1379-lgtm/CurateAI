import { AnimatePresence, motion } from 'framer-motion';
import ToolCard from './ToolCard';
import EmptyFolderState from './EmptyFolderState';
import { staggerContainer } from '@animations/variants';
import type { ToolWithCategory } from '@/types';

interface FolderContentProps {
  tools: ToolWithCategory[];
  searchQuery?: string;
  onEdit: (tool: ToolWithCategory) => void;
  onDelete: (tool: ToolWithCategory) => void;
  /** Passed through to the empty state so it can deep-link back to Home with this category preselected. */
  categoryId?: string;
}

export default function FolderContent({ tools, searchQuery, onEdit, onDelete, categoryId }: FolderContentProps) {
  if (tools.length === 0) {
    return <EmptyFolderState categoryId={categoryId} />;
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {tools.map((tool) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            searchQuery={searchQuery}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

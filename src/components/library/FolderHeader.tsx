import { motion } from 'framer-motion';
import { ChevronRight, Trash2 } from 'lucide-react';
import { getCategoryIcon } from '@constants/categoryIcons';
import ToolCountBadge from './ToolCountBadge';
import type { Category } from '@/types';

interface FolderHeaderProps {
  category: Category;
  toolCount: number;
  isExpanded: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export default function FolderHeader({ category, toolCount, isExpanded, onToggle, onDelete }: FolderHeaderProps) {
  const Icon = getCategoryIcon(category.name);

  return (
    <div className="flex w-full items-center gap-4">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${category.name} folder`}
        className="flex min-w-0 flex-1 items-center gap-4 text-left"
      >
        <motion.span
          whileHover={{ rotate: -4, scale: 1.05 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
          style={{
            backgroundColor: `${category.color}22`,
            boxShadow: `0 0 20px ${category.color}33`,
          }}
        >
          <Icon size={20} style={{ color: category.color }} />
        </motion.span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate font-display text-base font-medium text-text-primary">
              {category.name}
            </span>
            <ToolCountBadge count={toolCount} />
          </span>
        </span>
      </button>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
          aria-label={`Delete ${category.name} folder`}
          className="rounded-xl p-2 text-text-tertiary opacity-100 transition-all duration-200 hover:bg-danger/15 hover:text-danger focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
        >
          <Trash2 size={16} />
        </button>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${category.name} folder`}
          className="rounded-xl p-2 text-text-tertiary transition-colors duration-200 hover:bg-glass-hover hover:text-text-primary"
        >
          <motion.span
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            <ChevronRight size={18} />
          </motion.span>
        </button>
      </div>
    </div>
  );
}

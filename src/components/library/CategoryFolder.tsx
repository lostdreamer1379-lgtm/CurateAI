import { memo, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '@lib/cn';
import FolderHeader from './FolderHeader';
import FolderContent from './FolderContent';
import type { CategoryGroup } from '@utils/library';
import type { ToolWithCategory } from '@/types';

interface CategoryFolderProps {
  group: CategoryGroup;
  isExpanded: boolean;
  isDimmed: boolean;
  /** Stable handler — receives the category id rather than being pre-bound by the parent. */
  onToggle: (categoryId: string) => void;
  onEditTool: (tool: ToolWithCategory) => void;
  onDeleteTool: (tool: ToolWithCategory) => void;
  /** Stable handler — receives the whole group so the confirmation dialog can show an accurate tool count. */
  onDeleteCategory: (group: CategoryGroup) => void;
}

function CategoryFolder({
  group,
  isExpanded,
  isDimmed,
  onToggle,
  onEditTool,
  onDeleteTool,
  onDeleteCategory,
}: CategoryFolderProps) {
  const { category, tools } = group;

  const handleToggle = useCallback(() => onToggle(category.id), [onToggle, category.id]);
  const handleDelete = useCallback(() => onDeleteCategory(group), [onDeleteCategory, group]);

  return (
    <motion.div
      layout
      animate={{
        opacity: isDimmed ? 0.45 : 1,
        filter: isDimmed ? 'blur(1.5px)' : 'blur(0px)',
      }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'group glass-panel glass-panel-hover rounded-3xl p-5 sm:p-6',
        isExpanded && 'glow-border'
      )}
      style={{ gridColumn: isExpanded ? '1 / -1' : undefined }}
    >
      <FolderHeader
        category={category}
        toolCount={tools.length}
        isExpanded={isExpanded}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-5 border-t border-glass-border pt-5">
              <FolderContent tools={tools} onEdit={onEditTool} onDelete={onDeleteTool} categoryId={category.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default memo(CategoryFolder);

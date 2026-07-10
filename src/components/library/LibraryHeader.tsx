import { motion } from 'framer-motion';
import GlassSearchBar from './GlassSearchBar';
import SortDropdown from './SortDropdown';
import ToolCountBadge from './ToolCountBadge';
import type { SortOption } from '@/types';

interface LibraryHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  toolCount: number;
}

export default function LibraryHeader({
  search,
  onSearchChange,
  sort,
  onSortChange,
  toolCount,
}: LibraryHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-text-primary sm:text-4xl">
            AI Library
          </h1>
          <p className="mt-1.5 flex items-center gap-2 text-sm text-text-secondary">
            Your curated collection of AI tools.
            <ToolCountBadge count={toolCount} />
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <GlassSearchBar value={search} onChange={onSearchChange} />
        </div>
        <SortDropdown value={sort} onChange={onSortChange} />
      </div>
    </motion.div>
  );
}

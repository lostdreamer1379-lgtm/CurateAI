import { memo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Pencil, Trash2, Globe } from 'lucide-react';
import HighlightText from './HighlightText';
import { getDomain } from '@utils/url';
import { formatAddedDate } from '@utils/date';
import { fadeSlideUp } from '@animations/variants';
import type { ToolWithCategory } from '@/types';

interface ToolCardProps {
  tool: ToolWithCategory;
  searchQuery?: string;
  onEdit: (tool: ToolWithCategory) => void;
  onDelete: (tool: ToolWithCategory) => void;
}

function ToolCard({ tool, searchQuery = '', onEdit, onDelete }: ToolCardProps) {
  const domain = getDomain(tool.url) ?? tool.url;

  return (
    <motion.div
      layout
      variants={fadeSlideUp}
      initial="initial"
      animate="animate"
      exit="exit"
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel group relative overflow-hidden rounded-2xl p-5 transition-shadow duration-300 hover:shadow-glow"
    >
      {/* subtle top glass reflection */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/5">
          {tool.favicon ? (
            <img
              src={tool.favicon}
              alt=""
              className="h-5 w-5"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          <Globe size={18} className={tool.favicon ? 'hidden text-text-tertiary' : 'text-text-tertiary'} />
        </span>

        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-[15px] font-medium text-text-primary">
            <HighlightText text={tool.title} query={searchQuery} />
          </h3>
          <p className="truncate text-xs text-text-tertiary">
            <HighlightText text={domain} query={searchQuery} />
          </p>
        </div>
      </div>

      {tool.description && (
        <p className="mt-3 line-clamp-2 text-sm text-text-secondary">
          <HighlightText text={tool.description} query={searchQuery} />
        </p>
      )}

      {tool.notes && (
        <p className="mt-2 line-clamp-2 rounded-xl bg-glass px-3 py-2 text-xs text-text-secondary">
          <HighlightText text={tool.notes} query={searchQuery} />
        </p>
      )}

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[11px] text-text-tertiary">{formatAddedDate(tool.created_at)}</span>

        <div className="flex items-center gap-1 opacity-80 transition-opacity duration-200 group-hover:opacity-100">
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${tool.title} in a new tab`}
            className="rounded-lg p-1.5 text-text-secondary transition-all duration-200 hover:bg-glass-hover hover:text-accent hover:scale-110"
          >
            <ExternalLink size={15} />
          </a>
          <button
            type="button"
            onClick={() => onEdit(tool)}
            aria-label={`Edit ${tool.title}`}
            className="rounded-lg p-1.5 text-text-secondary transition-all duration-200 hover:bg-glass-hover hover:text-text-primary hover:scale-110"
          >
            <Pencil size={15} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(tool)}
            aria-label={`Delete ${tool.title}`}
            className="rounded-lg p-1.5 text-text-secondary transition-all duration-200 hover:bg-danger/15 hover:text-danger hover:scale-110"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default memo(ToolCard);

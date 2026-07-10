import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import type { ResolvedUrlMetadata } from '@utils/url';

interface UrlPreviewProps {
  metadata: ResolvedUrlMetadata;
}

export default function UrlPreview({ metadata }: UrlPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, y: -8, height: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden"
    >
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-glass-border bg-glass px-4 py-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white/5">
          <img
            src={metadata.favicon}
            alt=""
            className="h-5 w-5"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <Globe size={16} className="hidden text-text-tertiary" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-text-primary">{metadata.title}</p>
          <p className="truncate text-xs text-text-tertiary">{metadata.domain}</p>
        </div>
      </div>
    </motion.div>
  );
}

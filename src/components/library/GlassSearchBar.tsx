import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@lib/cn';

interface GlassSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function GlassSearchBar({
  value,
  onChange,
  placeholder = 'Search your vault…',
}: GlassSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      layout
      animate={{ scale: isFocused ? 1.015 : 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'glass-panel flex items-center gap-2.5 rounded-2xl px-4 py-3 transition-shadow duration-300',
        isFocused && 'border-accent/50 shadow-glow'
      )}
    >
      <Search size={17} className={cn('shrink-0 transition-colors duration-200', isFocused ? 'text-accent' : 'text-text-tertiary')} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        aria-label="Search your vault"
        className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="shrink-0 rounded-full p-1 text-text-tertiary transition-colors duration-200 hover:bg-glass-hover hover:text-text-primary"
        >
          <X size={14} />
        </button>
      )}
    </motion.div>
  );
}

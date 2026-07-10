import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Plus, Check } from 'lucide-react';
import { cn } from '@lib/cn';

export interface GlassDropdownOption {
  value: string;
  label: string;
  color?: string;
}

interface GlassDropdownProps {
  options: GlassDropdownOption[];
  value: string | null;
  onChange: (value: string) => void;
  onCreateNew?: () => void;
  createLabel?: string;
  placeholder?: string;
  error?: string;
  isLoading?: boolean;
  showDot?: boolean;
  /**
   * 'overlay' (default) floats the panel above surrounding content, like a
   * typical select. 'push' expands inline, in normal document flow, so
   * everything below it in the layout animates downward instead of being
   * covered — used for the category picker so it never overlaps the Notes
   * field or the submit button.
   */
  expandBehavior?: 'overlay' | 'push';
}

export default function GlassDropdown({
  options,
  value,
  onChange,
  onCreateNew,
  createLabel = 'New Category',
  placeholder = 'Select a category',
  error,
  isLoading = false,
  showDot = true,
  expandBehavior = 'overlay',
}: GlassDropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const selected = options.find((o) => o.value === value) ?? null;

  // Flat list of rows for keyboard roving: every category option, plus the
  // "New Category" trigger as a virtual final row when present.
  const rowCount = options.length + (onCreateNew ? 1 : 0);

  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) {
      setActiveIndex(-1);
      return;
    }
    const selectedIndex = options.findIndex((o) => o.value === value);
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
  }, [open, options, value]);

  useEffect(() => {
    if (open && activeIndex >= 0) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [open, activeIndex]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function selectOption(optionValue: string) {
    onChange(optionValue);
    setOpen(false);
  }

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') {
      event.stopPropagation();
      setOpen(false);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((i) => (i + 1) % rowCount);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => (i - 1 + rowCount) % rowCount);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (activeIndex >= 0 && activeIndex < options.length) {
        selectOption(options[activeIndex]!.value);
      } else if (activeIndex === options.length && onCreateNew) {
        setOpen(false);
        onCreateNew();
      }
    }
  }

  const panel = (
    <motion.ul
      id={listboxId}
      role="listbox"
      aria-activedescendant={activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined}
      onKeyDown={handleListKeyDown}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }}
      className={cn(
        'glass-panel flex max-h-72 flex-col gap-1 overflow-y-auto rounded-2xl p-2 shadow-glass backdrop-blur-glass',
        expandBehavior === 'overlay' && 'absolute z-30 mt-2 w-full'
      )}
    >
      {options.map((option, index) => (
        <li key={option.value} id={`${listboxId}-opt-${index}`} role="option" aria-selected={option.value === value}>
          <button
            ref={(el) => {
              optionRefs.current[index] = el;
            }}
            type="button"
            tabIndex={-1}
            onClick={() => selectOption(option.value)}
            onMouseEnter={() => setActiveIndex(index)}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm transition-all duration-150',
              option.value === value
                ? 'bg-accent-soft text-text-primary'
                : 'text-text-secondary hover:bg-glass-hover hover:text-text-primary',
              activeIndex === index && 'bg-glass-hover text-text-primary shadow-[0_0_16px_rgba(139,92,246,0.22)]'
            )}
          >
            {showDot && (
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: option.color ?? '#8B5CF6' }}
              />
            )}
            <span className="min-w-0 flex-1 truncate text-left">{option.label}</span>
            {option.value === value && <Check size={14} className="shrink-0 text-accent" />}
          </button>
        </li>
      ))}

      {onCreateNew && (
        <>
          <li aria-hidden className="my-0.5 h-px bg-glass-border" />
          <li>
            <button
              ref={(el) => {
                optionRefs.current[options.length] = el;
              }}
              type="button"
              tabIndex={-1}
              onClick={() => {
                setOpen(false);
                onCreateNew();
              }}
              onMouseEnter={() => setActiveIndex(options.length)}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm text-accent transition-all duration-150 hover:bg-accent-soft',
                activeIndex === options.length && 'bg-accent-soft shadow-[0_0_16px_rgba(139,92,246,0.22)]'
              )}
            >
              <Plus size={15} strokeWidth={2.5} />
              {createLabel}
            </button>
          </li>
        </>
      )}
    </motion.ul>
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          'input-glass flex w-full items-center justify-between gap-2 text-left',
          error && 'border-danger/60'
        )}
      >
        <span className="flex items-center gap-2 truncate">
          {selected ? (
            <>
              {showDot && (
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: selected.color ?? '#8B5CF6' }}
                />
              )}
              <span className="truncate text-text-primary">{selected.label}</span>
            </>
          ) : (
            <span className="text-text-tertiary">
              {isLoading ? 'Loading categories…' : placeholder}
            </span>
          )}
        </span>
        <ChevronDown
          size={16}
          className={cn('shrink-0 text-text-tertiary transition-transform duration-300 ease-premium', open && 'rotate-180')}
        />
      </button>

      {expandBehavior === 'push' ? (
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="push-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 34, mass: 0.9 }}
              className="overflow-hidden"
            >
              <div className="pt-2">{panel}</div>
            </motion.div>
          )}
        </AnimatePresence>
      ) : (
        <AnimatePresence>{open && panel}</AnimatePresence>
      )}

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-1.5 pl-1 text-xs text-danger"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

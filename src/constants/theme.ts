import type { SortOption } from '@/types';

/**
 * Single source of truth for design tokens referenced in JS/TS (not Tailwind classes).
 * Mirrors tailwind.config.ts — keep both in sync if palette changes.
 */
export const COLORS = {
  bg: '#000000',
  surface: '#0B0B0B',
  glass: 'rgba(255,255,255,0.05)',
  border: 'rgba(255,255,255,0.08)',
  accentPrimary: '#8B5CF6',
  accentSecondary: '#A855F7',
  textPrimary: '#FFFFFF',
  textSecondary: '#A1A1AA',
  success: '#22C55E',
  danger: '#EF4444',
} as const;

/** Curated accent-color choices offered when creating a category. */
export const CATEGORY_COLOR_PRESETS = [
  '#8B5CF6', // violet (brand default)
  '#A855F7', // purple
  '#EC4899', // pink
  '#F97316', // orange
  '#EAB308', // amber
  '#22C55E', // green
  '#14B8A6', // teal
  '#3B82F6', // blue
  '#6366F1', // indigo
  '#EF4444', // red
] as const;

/** Default categories seeded for a first-run empty vault. */
export const DEFAULT_CATEGORY_NAMES = [
  'Coding',
  'Design',
  'Writing',
  'Video',
  'Image',
  'Agents',
  'Research',
  'Automation',
  'Productivity',
] as const;

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'alphabetical_asc', label: 'Alphabetical A\u2013Z' },
  { value: 'alphabetical_desc', label: 'Alphabetical Z\u2013A' },
  { value: 'recently_added', label: 'Recently Added' },
];

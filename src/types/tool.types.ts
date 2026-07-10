/**
 * Core domain types for CurateAI.
 * These mirror the Supabase schema and are the single source of truth
 * for shape of data flowing through services -> hooks -> UI.
 */

export interface Category {
  id: string;
  name: string;
  color: string;
  created_at: string;
}

export interface Tool {
  id: string;
  title: string;
  url: string;
  favicon: string | null;
  description: string | null;
  category_id: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

/** Tool joined with its parent category, used for read-heavy views (Library). */
export interface ToolWithCategory extends Tool {
  category: Category | null;
}

/** Payload shapes for mutations — never reuse the full entity for writes. */
export interface CreateToolInput {
  title: string;
  url: string;
  favicon?: string | null;
  description?: string | null;
  category_id: string;
  notes?: string | null;
}

export interface UpdateToolInput {
  id: string;
  title?: string;
  url?: string;
  favicon?: string | null;
  description?: string | null;
  category_id?: string;
  notes?: string | null;
}

export interface CreateCategoryInput {
  name: string;
  color: string;
}

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'alphabetical_asc'
  | 'alphabetical_desc'
  | 'recently_added';

/** Metadata resolved client-side from a pasted URL, before a tool is saved. */
export interface UrlMetadata {
  title: string | null;
  favicon: string | null;
  domain: string | null;
  description: string | null;
}

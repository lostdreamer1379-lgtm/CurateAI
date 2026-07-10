import type { SortOption, ToolWithCategory } from '@/types';

export function sortTools(tools: ToolWithCategory[], sort: SortOption): ToolWithCategory[] {
  const copy = [...tools];

  switch (sort) {
    case 'oldest':
      return copy.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
    case 'alphabetical_asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'alphabetical_desc':
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case 'recently_added':
    case 'newest':
    default:
      return copy.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
}

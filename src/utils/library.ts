import type { Category, ToolWithCategory } from '@/types';

export interface CategoryGroup {
  category: Category;
  tools: ToolWithCategory[];
}

/** Builds one group per category (even if empty) so every folder always renders. */
export function groupToolsByCategory(
  categories: Category[],
  tools: ToolWithCategory[]
): CategoryGroup[] {
  return categories.map((category) => ({
    category,
    tools: tools.filter((tool) => tool.category_id === category.id),
  }));
}

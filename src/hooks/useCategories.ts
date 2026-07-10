import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { categoryService } from '@services/index';
import { TOOLS_QUERY_KEY } from './useTools';
import type { Category, CreateCategoryInput } from '@/types';

export const CATEGORIES_QUERY_KEY = ['categories'] as const;

export function useCategories() {
  return useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: categoryService.fetchCategories,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCategoryInput) => categoryService.createCategory(input),
    onSuccess: (newCategory) => {
      queryClient.setQueryData<Category[]>(CATEGORIES_QUERY_KEY, (prev) => {
        const next = [...(prev ?? []), newCategory];
        return next.sort((a, b) => a.name.localeCompare(b.name));
      });
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (categoryId: string) => categoryService.deleteCategory(categoryId),
    onSuccess: (_data, categoryId) => {
      queryClient.setQueryData<Category[]>(CATEGORIES_QUERY_KEY, (prev) =>
        (prev ?? []).filter((c) => c.id !== categoryId)
      );
      // The deleted category's tools were removed too — refetch to drop them from the Library.
      queryClient.invalidateQueries({ queryKey: TOOLS_QUERY_KEY });
    },
  });
}

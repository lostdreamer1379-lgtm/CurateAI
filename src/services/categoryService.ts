import { supabase } from '@lib/supabase';
import { AppError, toAppError } from '@lib/errors';
import type { Category, CreateCategoryInput } from '@/types';

export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw toAppError(error);
  return data ?? [];
}

export async function createCategory(input: CreateCategoryInput): Promise<Category> {
  const { data, error } = await supabase
    .from('categories')
    .insert({ name: input.name.trim(), color: input.color })
    .select('*')
    .single();

  if (error) {
    // Postgres unique_violation on categories.name
    if (error.code === '23505') {
      throw new AppError('A category with that name already exists.', 'VALIDATION');
    }
    throw toAppError(error);
  }
  return data;
}

/**
 * Deletes a category and every tool inside it. The `tools.category_id`
 * foreign key is ON DELETE SET NULL (so tools survive if the category is
 * removed some other way), but this feature explicitly promises the user a
 * full removal, so we delete the tools first, then the category, both here.
 */
export async function deleteCategory(categoryId: string): Promise<void> {
  const { error: toolsError } = await supabase.from('tools').delete().eq('category_id', categoryId);
  if (toolsError) throw toAppError(toolsError);

  const { error: categoryError } = await supabase.from('categories').delete().eq('id', categoryId);
  if (categoryError) throw toAppError(categoryError);
}

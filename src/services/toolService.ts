import { supabase } from '@lib/supabase';
import { AppError, toAppError } from '@lib/errors';
import type { CreateToolInput, Tool, ToolWithCategory, UpdateToolInput } from '@/types';

export async function fetchTools(): Promise<ToolWithCategory[]> {
  const { data, error } = await supabase
    .from('tools')
    .select('*, category:categories(*)')
    .order('created_at', { ascending: false });

  if (error) throw toAppError(error);
  return (data ?? []) as unknown as ToolWithCategory[];
}

export async function createTool(input: CreateToolInput): Promise<Tool> {
  const { data: existing, error: lookupError } = await supabase
    .from('tools')
    .select('id')
    .eq('url', input.url)
    .maybeSingle();

  if (lookupError) throw toAppError(lookupError);
  if (existing) {
    throw new AppError('This tool is already in your vault.', 'VALIDATION');
  }

  const { data, error } = await supabase
    .from('tools')
    .insert({
      title: input.title.trim(),
      url: input.url,
      favicon: input.favicon ?? null,
      description: input.description ?? null,
      category_id: input.category_id,
      notes: input.notes?.trim() || null,
    })
    .select('*')
    .single();

  if (error) throw toAppError(error);
  return data;
}

export async function updateTool(input: UpdateToolInput): Promise<Tool> {
  const { id, ...rest } = input;
  const { data, error } = await supabase
    .from('tools')
    .update(rest)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw toAppError(error);
  return data;
}

export async function deleteTool(id: string): Promise<void> {
  const { error } = await supabase.from('tools').delete().eq('id', id);
  if (error) throw toAppError(error);
}

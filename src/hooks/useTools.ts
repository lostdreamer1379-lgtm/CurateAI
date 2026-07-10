import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toolService } from '@services/index';
import type { CreateToolInput, ToolWithCategory, UpdateToolInput } from '@/types';

export const TOOLS_QUERY_KEY = ['tools'] as const;

export function useTools() {
  return useQuery({
    queryKey: TOOLS_QUERY_KEY,
    queryFn: toolService.fetchTools,
  });
}

export function useCreateTool() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateToolInput) => toolService.createTool(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TOOLS_QUERY_KEY });
    },
  });
}

export function useUpdateTool() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateToolInput) => toolService.updateTool(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TOOLS_QUERY_KEY });
    },
  });
}

export function useDeleteTool() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => toolService.deleteTool(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: TOOLS_QUERY_KEY });
      const previous = queryClient.getQueryData<ToolWithCategory[]>(TOOLS_QUERY_KEY);
      queryClient.setQueryData<ToolWithCategory[]>(TOOLS_QUERY_KEY, (prev) =>
        (prev ?? []).filter((tool) => tool.id !== id)
      );
      return { previous };
    },
    onError: (_err, _id, context) => {
      if (context?.previous) {
        queryClient.setQueryData(TOOLS_QUERY_KEY, context.previous);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: TOOLS_QUERY_KEY });
    },
  });
}

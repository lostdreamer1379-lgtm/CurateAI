import { AlertTriangle } from 'lucide-react';
import GlassModal from '@components/ui/GlassModal';
import GlassButton from '@components/ui/GlassButton';
import { useDeleteCategory } from '@hooks/useCategories';
import { useToast } from '@hooks/useToast';
import type { CategoryGroup } from '@utils/library';

interface DeleteCategoryModalProps {
  group: CategoryGroup | null;
  onClose: () => void;
}

export default function DeleteCategoryModal({ group, onClose }: DeleteCategoryModalProps) {
  const deleteCategory = useDeleteCategory();
  const { showToast } = useToast();

  const toolCount = group?.tools.length ?? 0;
  const hasTools = toolCount > 0;

  async function handleConfirm() {
    if (!group) return;
    const { category } = group;
    try {
      await deleteCategory.mutateAsync(category.id);
      showToast({
        variant: 'success',
        title: 'Category deleted',
        description: hasTools
          ? `${category.name} and ${toolCount} tool${toolCount === 1 ? '' : 's'} were removed.`
          : `${category.name} was removed.`,
      });
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not delete this category.';
      showToast({ variant: 'error', title: 'Delete failed', description: message });
    }
  }

  return (
    <GlassModal isOpen={Boolean(group)} onClose={onClose} title="Delete category">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-danger/15 text-danger">
          <AlertTriangle size={18} />
        </span>
        <div>
          {hasTools ? (
            <>
              <p className="text-sm text-text-primary">
                This category contains {toolCount} tool{toolCount === 1 ? '' : 's'}.
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Deleting it will permanently remove all tools inside.
              </p>
            </>
          ) : (
            <p className="text-sm text-text-primary">Delete &ldquo;{group?.category.name}&rdquo;?</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-3">
        <GlassButton type="button" variant="ghost" onClick={onClose}>
          Cancel
        </GlassButton>
        <GlassButton type="button" variant="danger" onClick={handleConfirm} isLoading={deleteCategory.isPending}>
          Delete
        </GlassButton>
      </div>
    </GlassModal>
  );
}

import { AlertTriangle } from 'lucide-react';
import GlassModal from '@components/ui/GlassModal';
import GlassButton from '@components/ui/GlassButton';
import { useDeleteTool } from '@hooks/useTools';
import { useToast } from '@hooks/useToast';
import type { ToolWithCategory } from '@/types';

interface DeleteConfirmationModalProps {
  tool: ToolWithCategory | null;
  onClose: () => void;
}

export default function DeleteConfirmationModal({ tool, onClose }: DeleteConfirmationModalProps) {
  const deleteTool = useDeleteTool();
  const { showToast } = useToast();

  async function handleConfirm() {
    if (!tool) return;
    const title = tool.title;
    try {
      await deleteTool.mutateAsync(tool.id);
      showToast({ variant: 'success', title: 'Removed from vault', description: `${title} was deleted.` });
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not delete this tool.';
      showToast({ variant: 'error', title: 'Delete failed', description: message });
    }
  }

  return (
    <GlassModal isOpen={Boolean(tool)} onClose={onClose} title="Delete tool">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-danger/15 text-danger">
          <AlertTriangle size={18} />
        </span>
        <div>
          <p className="text-sm text-text-primary">
            Delete &ldquo;{tool?.title}&rdquo;?
          </p>
          <p className="mt-1 text-sm text-text-secondary">This action cannot be undone.</p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-end gap-3">
        <GlassButton type="button" variant="ghost" onClick={onClose}>
          Cancel
        </GlassButton>
        <GlassButton
          type="button"
          variant="danger"
          onClick={handleConfirm}
          isLoading={deleteTool.isPending}
        >
          Delete
        </GlassButton>
      </div>
    </GlassModal>
  );
}

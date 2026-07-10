import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { z } from 'zod';
import GlassModal from '@components/ui/GlassModal';
import GlassButton from '@components/ui/GlassButton';
import GlassDropdown from '@components/ui/GlassDropdown';
import GlassInput from '@components/ui/GlassInput';
import NotesInput from '@components/home/NotesInput';
import { NOTES_MAX_LENGTH } from '@utils/validation';
import { useCategories } from '@hooks/useCategories';
import { useUpdateTool } from '@hooks/useTools';
import { useToast } from '@hooks/useToast';
import type { ToolWithCategory } from '@/types';

const editToolSchema = z.object({
  categoryId: z.string().min(1, 'Choose a category.'),
  description: z.string().max(200, 'Keep the description under 200 characters.'),
  notes: z.string().max(NOTES_MAX_LENGTH, `Notes must be ${NOTES_MAX_LENGTH} characters or fewer.`),
});

type EditToolFormValues = z.infer<typeof editToolSchema>;

interface EditToolModalProps {
  tool: ToolWithCategory | null;
  onClose: () => void;
}

export default function EditToolModal({ tool, onClose }: EditToolModalProps) {
  const { data: categories } = useCategories();
  const updateTool = useUpdateTool();
  const { showToast } = useToast();

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<EditToolFormValues>({
    resolver: zodResolver(editToolSchema),
    defaultValues: { categoryId: '', description: '', notes: '' },
  });

  useEffect(() => {
    if (tool) {
      reset({
        categoryId: tool.category_id ?? '',
        description: tool.description ?? '',
        notes: tool.notes ?? '',
      });
    }
  }, [tool, reset]);

  const notesValue = watch('notes');

  async function onSubmit(values: EditToolFormValues) {
    if (!tool) return;
    try {
      await updateTool.mutateAsync({
        id: tool.id,
        category_id: values.categoryId,
        description: values.description || null,
        notes: values.notes || null,
      });
      showToast({ variant: 'success', title: 'Changes saved', description: `${tool.title} was updated.` });
      onClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not save changes.';
      showToast({ variant: 'error', title: 'Update failed', description: message });
    }
  }

  const categoryOptions = (categories ?? []).map((c) => ({ value: c.id, label: c.name, color: c.color }));

  return (
    <GlassModal isOpen={Boolean(tool)} onClose={onClose} title={tool ? `Edit "${tool.title}"` : 'Edit tool'}>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" noValidate>
        <motion.div layout>
          <label htmlFor="edit-category" className="mb-2 block text-xs font-medium text-text-secondary">
            Category
          </label>
          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <GlassDropdown
                options={categoryOptions}
                value={field.value || null}
                onChange={field.onChange}
                error={errors.categoryId?.message}
                expandBehavior="push"
              />
            )}
          />
        </motion.div>

        <motion.div layout="position">
          <label htmlFor="edit-description" className="mb-2 block text-xs font-medium text-text-secondary">
            Description <span className="text-text-tertiary">(optional)</span>
          </label>
          <GlassInput
            id="edit-description"
            placeholder="A short description of what this tool does"
            error={errors.description?.message}
            {...register('description')}
          />
        </motion.div>

        <motion.div layout="position">
          <label htmlFor="edit-notes" className="mb-2 block text-xs font-medium text-text-secondary">
            Notes
          </label>
          <NotesInput
            id="edit-notes"
            placeholder="Why you saved it, what it's good for…"
            error={errors.notes?.message}
            value={notesValue}
            {...register('notes')}
          />
        </motion.div>

        <motion.div layout="position" className="flex items-center justify-end gap-3 pt-1">
          <GlassButton type="button" variant="ghost" onClick={onClose}>
            Cancel
          </GlassButton>
          <GlassButton type="submit" isLoading={isSubmitting}>
            Save Changes
          </GlassButton>
        </motion.div>
      </form>
    </GlassModal>
  );
}

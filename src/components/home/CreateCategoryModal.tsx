import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import GlassModal from '@components/ui/GlassModal';
import GlassInput from '@components/ui/GlassInput';
import GlassButton from '@components/ui/GlassButton';
import { createCategorySchema, type CreateCategoryFormValues } from '@utils/validation';
import { CATEGORY_COLOR_PRESETS } from '@constants/theme';
import { useCreateCategory } from '@hooks/useCategories';
import { useToast } from '@hooks/useToast';
import type { Category } from '@/types';

interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (category: Category) => void;
}

export default function CreateCategoryModal({ isOpen, onClose, onCreated }: CreateCategoryModalProps) {
  const { showToast } = useToast();
  const createCategory = useCreateCategory();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateCategoryFormValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: { name: '', color: CATEGORY_COLOR_PRESETS[0] },
  });

  function handleClose() {
    reset({ name: '', color: CATEGORY_COLOR_PRESETS[0] });
    setSubmitError(null);
    onClose();
  }

  async function onSubmit(values: CreateCategoryFormValues) {
    setSubmitError(null);
    try {
      const category = await createCategory.mutateAsync(values);
      showToast({ variant: 'success', title: 'Category created', description: `${category.name} is ready to use.` });
      onCreated(category);
      handleClose();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Could not create category.';
      setSubmitError(message);
      showToast({ variant: 'error', title: 'Could not create category', description: message });
    }
  }

  return (
    <GlassModal isOpen={isOpen} onClose={handleClose} title="New Category">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div>
          <label htmlFor="category-name" className="mb-1.5 block text-xs font-medium text-text-secondary">
            Category Name
          </label>
          <GlassInput
            id="category-name"
            placeholder="e.g. Agents"
            autoFocus
            error={errors.name?.message}
            {...register('name')}
          />
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-text-secondary">Accent Color</span>
          <Controller
            control={control}
            name="color"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Accent color">
                {CATEGORY_COLOR_PRESETS.map((color) => {
                  const isActive = field.value === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      aria-label={color}
                      onClick={() => field.onChange(color)}
                      className="relative flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-200 ease-premium hover:scale-110"
                      style={{ backgroundColor: color }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="color-check"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute inset-0 flex items-center justify-center rounded-full ring-2 ring-white/80 ring-offset-2 ring-offset-bg-surface"
                        >
                          <Check size={16} className="text-white drop-shadow" />
                        </motion.span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          />
        </div>

        {submitError && (
          <p role="alert" className="text-xs text-danger">
            {submitError}
          </p>
        )}

        <div className="flex items-center justify-end gap-3 pt-1">
          <GlassButton type="button" variant="ghost" onClick={handleClose}>
            Cancel
          </GlassButton>
          <GlassButton type="submit" isLoading={isSubmitting}>
            Save
          </GlassButton>
        </div>
      </form>
    </GlassModal>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { AnimatePresence, motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Link2 } from 'lucide-react';
import GlassCard from '@components/ui/GlassCard';
import GlassInput from '@components/ui/GlassInput';
import GlassButton from '@components/ui/GlassButton';
import GlassDropdown, { type GlassDropdownOption } from '@components/ui/GlassDropdown';
import NotesInput from './NotesInput';
import UrlPreview from './UrlPreview';
import CreateCategoryModal from './CreateCategoryModal';
import { addToolSchema, type AddToolFormValues } from '@utils/validation';
import { resolveUrlMetadata } from '@utils/url';
import { useCategories } from '@hooks/useCategories';
import { useCreateTool } from '@hooks/useTools';
import { useToast } from '@hooks/useToast';
import type { Category } from '@/types';

const EMPTY_VALUES: AddToolFormValues = { url: '', categoryId: '', notes: '' };

export default function AddToolForm() {
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const createTool = useCreateTool();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [isCategoryModalOpen, setCategoryModalOpen] = useState(false);
  const [justSucceeded, setJustSucceeded] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<AddToolFormValues>({
    resolver: zodResolver(addToolSchema),
    defaultValues: EMPTY_VALUES,
    mode: 'onChange',
  });

  const urlValue = watch('url');
  const notesValue = watch('notes');

  const metadata = useMemo(() => resolveUrlMetadata(urlValue), [urlValue]);

  const categoryOptions: GlassDropdownOption[] = (categories ?? []).map((c) => ({
    value: c.id,
    label: c.name,
    color: c.color,
  }));

  // Deep-link support: arriving from a folder's "+ Add Tool" empty state
  // (Library → Home?category=<id>) preselects that category once it's loaded.
  useEffect(() => {
    const preselectedId = searchParams.get('category');
    if (!preselectedId || !categories) return;
    const exists = categories.some((c) => c.id === preselectedId);
    if (exists) {
      setValue('categoryId', preselectedId, { shouldValidate: true });
    }
    setSearchParams((params) => {
      params.delete('category');
      return params;
    }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories]);

  function handleCategoryCreated(category: Category) {
    setValue('categoryId', category.id, { shouldValidate: true });
  }

  async function onSubmit(values: AddToolFormValues) {
    const resolved = resolveUrlMetadata(values.url);
    if (!resolved) return;

    try {
      await createTool.mutateAsync({
        title: resolved.title,
        url: resolved.url,
        favicon: resolved.favicon,
        category_id: values.categoryId,
        notes: values.notes || null,
      });

      setJustSucceeded(true);
      showToast({
        variant: 'success',
        title: 'Saved to your vault',
        description: `${resolved.title} was added.`,
      });
      reset(EMPTY_VALUES);
      window.setTimeout(() => setJustSucceeded(false), 1400);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      showToast({ variant: 'error', title: 'Could not save this tool', description: message });
    }
  }

  return (
    <>
      <GlassCard glow layout className="mx-auto mt-10 w-full max-w-xl p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-7" noValidate>
          <motion.div layout="position">
            <label htmlFor="tool-url" className="mb-2 block text-xs font-medium text-text-secondary">
              Website URL
            </label>
            <GlassInput
              id="tool-url"
              icon={<Link2 size={16} />}
              placeholder="Paste an AI tool URL..."
              autoComplete="off"
              autoFocus
              error={errors.url?.message}
              {...register('url')}
            />
            <AnimatePresence>
              {!errors.url && metadata && <UrlPreview metadata={metadata} />}
            </AnimatePresence>
            {!urlValue && (
              <p className="mt-2 pl-1 text-xs text-text-tertiary">
                e.g. https://cursor.com, https://bolt.new, https://github.com/...
              </p>
            )}
          </motion.div>

          <motion.div layout>
            <label htmlFor="tool-category" className="mb-2 block text-xs font-medium text-text-secondary">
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
                  onCreateNew={() => setCategoryModalOpen(true)}
                  createLabel="New Category"
                  placeholder="Choose a category"
                  isLoading={categoriesLoading}
                  error={errors.categoryId?.message}
                  expandBehavior="push"
                />
              )}
            />
          </motion.div>

          <motion.div layout="position">
            <label htmlFor="notes" className="mb-2 block text-xs font-medium text-text-secondary">
              Notes <span className="text-text-tertiary">(optional)</span>
            </label>
            <NotesInput
              placeholder="Why you saved it, what it's good for…"
              error={errors.notes?.message}
              value={notesValue}
              {...register('notes')}
            />
          </motion.div>

          <motion.div layout="position">
            <GlassButton
              type="submit"
              fullWidth
              isLoading={isSubmitting}
              isSuccess={justSucceeded}
              disabled={!isValid}
              className="text-base"
            >
              Add to Vault
            </GlassButton>
          </motion.div>
        </form>
      </GlassCard>

      <CreateCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setCategoryModalOpen(false)}
        onCreated={handleCategoryCreated}
      />
    </>
  );
}

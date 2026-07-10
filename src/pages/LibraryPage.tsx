import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import PageTransition from '@components/shared/PageTransition';
import LibraryHeader from '@components/library/LibraryHeader';
import CategoryFolder from '@components/library/CategoryFolder';
import FolderContent from '@components/library/FolderContent';
import EditToolModal from '@components/library/EditToolModal';
import DeleteConfirmationModal from '@components/library/DeleteConfirmationModal';
import DeleteCategoryModal from '@components/library/DeleteCategoryModal';
import EmptyLibraryState from '@components/library/EmptyLibraryState';
import LoadingSkeleton from '@components/library/LoadingSkeleton';
import { useCategories } from '@hooks/useCategories';
import { useTools } from '@hooks/useTools';
import { filterTools } from '@utils/search';
import { sortTools } from '@utils/sort';
import { groupToolsByCategory, type CategoryGroup } from '@utils/library';
import { staggerContainer } from '@animations/variants';
import type { SortOption, ToolWithCategory } from '@/types';

export default function LibraryPage() {
  const { data: categories, isLoading: categoriesLoading, isError: categoriesError } = useCategories();
  const { data: tools, isLoading: toolsLoading, isError: toolsError } = useTools();

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');
  const [expandedCategoryId, setExpandedCategoryId] = useState<string | null>(null);
  const [editingTool, setEditingTool] = useState<ToolWithCategory | null>(null);
  const [deletingTool, setDeletingTool] = useState<ToolWithCategory | null>(null);
  const [deletingCategory, setDeletingCategory] = useState<CategoryGroup | null>(null);

  const isLoading = categoriesLoading || toolsLoading;
  const isError = categoriesError || toolsError;
  const isSearching = search.trim().length > 0;

  const searchResults = useMemo(() => {
    if (!tools) return [];
    return sortTools(filterTools(tools, search), sort);
  }, [tools, search, sort]);

  const groups = useMemo(() => {
    if (!categories || !tools) return [];
    const grouped = groupToolsByCategory(categories, tools);
    return grouped.map((group) => ({ ...group, tools: sortTools(group.tools, sort) }));
  }, [categories, tools, sort]);

  const toggleFolder = useCallback((categoryId: string) => {
    setExpandedCategoryId((current) => (current === categoryId ? null : categoryId));
  }, []);

  const handleCloseDeleteCategory = useCallback(() => {
    setDeletingCategory((current) => {
      if (current) {
        setExpandedCategoryId((expanded) => (expanded === current.category.id ? null : expanded));
      }
      return null;
    });
  }, []);

  const totalToolCount = tools?.length ?? 0;
  const displayedCount = isSearching ? searchResults.length : totalToolCount;

  return (
    <PageTransition>
      <LibraryHeader
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
        toolCount={displayedCount}
      />

      {isLoading && <LoadingSkeleton />}

      {!isLoading && isError && (
        <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 text-sm text-danger">
          <AlertCircle size={18} className="shrink-0" />
          Something went wrong loading your vault. Try refreshing the page.
        </div>
      )}

      {!isLoading && !isError && totalToolCount === 0 && <EmptyLibraryState />}

      {!isLoading && !isError && totalToolCount > 0 && isSearching && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          <p className="mb-4 text-sm text-text-tertiary">
            {searchResults.length} result{searchResults.length === 1 ? '' : 's'} for &ldquo;{search}&rdquo;
          </p>
          {searchResults.length === 0 ? (
            <div className="glass-panel rounded-3xl px-8 py-14 text-center text-sm text-text-secondary">
              No tools match your search.
            </div>
          ) : (
            <FolderContent
              tools={searchResults}
              searchQuery={search}
              onEdit={setEditingTool}
              onDelete={setDeletingTool}
            />
          )}
        </motion.div>
      )}

      {!isLoading && !isError && totalToolCount > 0 && !isSearching && (
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence initial={false}>
            {groups.map((group) => (
              <CategoryFolder
                key={group.category.id}
                group={group}
                isExpanded={expandedCategoryId === group.category.id}
                isDimmed={Boolean(expandedCategoryId) && expandedCategoryId !== group.category.id}
                onToggle={toggleFolder}
                onEditTool={setEditingTool}
                onDeleteTool={setDeletingTool}
                onDeleteCategory={setDeletingCategory}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <EditToolModal tool={editingTool} onClose={() => setEditingTool(null)} />
      <DeleteConfirmationModal tool={deletingTool} onClose={() => setDeletingTool(null)} />
      <DeleteCategoryModal group={deletingCategory} onClose={handleCloseDeleteCategory} />
    </PageTransition>
  );
}

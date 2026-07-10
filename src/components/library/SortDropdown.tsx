import { ArrowUpDown } from 'lucide-react';
import GlassDropdown from '@components/ui/GlassDropdown';
import { SORT_OPTIONS } from '@constants/theme';
import type { SortOption } from '@/types';

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown size={15} className="hidden shrink-0 text-text-tertiary sm:block" />
      <div className="w-48">
        <GlassDropdown
          options={SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
          value={value}
          onChange={(v) => onChange(v as SortOption)}
          placeholder="Sort"
          showDot={false}
        />
      </div>
    </div>
  );
}

import Button from '@/components/atoms/Button';
import HabitIconGlyph from '@/features/habits/components/HabitIconGlyph';
import type {HabitIcon} from '@/features/habits/schemas/habit-icon.schema';
import {habitIconLabel} from '@/features/habits/utils/habit-icon-lookup';

const SelectedIconPreview = ({icon, onReset}: {icon: HabitIcon; onReset: () => void}) => (
  <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-border-light bg-white/[0.03] px-3 py-2.5">
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-border-light bg-background text-text-primary">
        <HabitIconGlyph icon={icon} size="medium" />
      </span>
      <p aria-live="polite" className="min-w-0 text-sm leading-tight font-medium">
        <span className="block text-xs font-normal text-text-secondary">Selected icon</span>
        <span className="mt-0.5 block truncate">{habitIconLabel(icon)}</span>
      </p>
    </div>
    <Button type="button" variant="link" size="text" className="shrink-0" onClick={onReset}>
      Reset icon
    </Button>
  </div>
);

export default SelectedIconPreview;

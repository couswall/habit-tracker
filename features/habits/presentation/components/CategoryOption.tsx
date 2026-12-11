import Button from '@/components/atoms/Button';
import CheckIcon from '@/components/atoms/icons/CheckIcon';
import PencilIcon from '@/components/atoms/icons/PencilIcon';
import TrashIcon from '@/components/atoms/icons/TrashIcon';
import type {Category} from '@/features/habits/domain/category.entity';

const CategoryOption = ({
  category,
  isSelected,
  onToggle,
  onEdit,
  onDelete,
}: {
  category: Category;
  isSelected: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) => (
  <li className="flex items-center justify-between gap-2 px-4 py-1.5 transition-colors hover:bg-surface/70">
    <button
      type="button"
      aria-pressed={isSelected}
      className="flex min-h-9 min-w-0 flex-1 items-center gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-secondary"
      onClick={onToggle}
    >
      <span
        aria-hidden="true"
        className={`grid size-4 shrink-0 place-items-center rounded border transition-colors ${
          isSelected ? 'border-primary bg-primary text-on-primary' : 'border-text-muted'
        }`}
      >
        {isSelected && <CheckIcon className="size-3.5" strokeWidth={3} />}
      </span>
      <span
        className={`truncate text-sm ${
          isSelected ? 'font-medium text-text-primary' : 'text-text-secondary'
        }`}
      >
        {category.name}
      </span>
    </button>
    <div className="flex shrink-0 items-center gap-1">
      <Button
        type="button"
        variant="ghost"
        size="small-icon"
        aria-label={`Edit ${category.name}`}
        onClick={onEdit}
      >
        <PencilIcon strokeWidth={1.8} />
      </Button>
      <Button
        type="button"
        variant="ghost-danger"
        size="small-icon"
        aria-label={`Delete ${category.name}`}
        onClick={onDelete}
      >
        <TrashIcon strokeWidth={1.8} />
      </Button>
    </div>
  </li>
);

export default CategoryOption;

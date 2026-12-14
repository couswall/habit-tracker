// Single-choice filter chips. No chip is pressed while value is undefined, such as
// during a search across every category.
const CategoryChips = <T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly {id: T; label: string}[];
  value: T | undefined;
  onChange: (value: T) => void;
}) => (
  <div
    role="group"
    aria-label={label}
    className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-3 [scrollbar-width:none]"
  >
    {options.map((option) => (
      <button
        key={option.id}
        type="button"
        aria-pressed={option.id === value}
        className="shrink-0 rounded-full border border-border-light bg-white/[0.03] px-3 py-1 text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-button-text"
        onClick={() => onChange(option.id)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default CategoryChips;

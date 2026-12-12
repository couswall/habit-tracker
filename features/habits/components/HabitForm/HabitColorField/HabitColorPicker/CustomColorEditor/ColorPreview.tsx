const ColorPreview = ({label, value}: {label: string; value: string}) => (
  <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border-light bg-background p-2">
    <span
      aria-hidden="true"
      className="size-6 shrink-0 rounded-full border border-border-light"
      style={{backgroundColor: value}}
    />
    <p className="min-w-0 text-xs leading-tight">
      <span className="block text-text-secondary">{label}</span>
      <span className="block truncate font-medium">{value}</span>
    </p>
  </div>
);

export default ColorPreview;

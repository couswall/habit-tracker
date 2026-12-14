import type {Ref} from 'react';

import SearchIcon from '@/components/atoms/icons/SearchIcon';

// A small search box for popovers and sheets. The container sets the background, and
// className carries any extra sizing.
const SearchField = ({
  label,
  value,
  onChange,
  inputRef,
  className = '',
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  inputRef?: Ref<HTMLInputElement>;
  className?: string;
}) => (
  <div className="relative">
    <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-secondary" />
    <input
      ref={inputRef}
      type="search"
      aria-label={label}
      placeholder={`${label}...`}
      value={value}
      autoComplete="off"
      spellCheck={false}
      onChange={(event) => onChange(event.target.value)}
      className={`form-control-sm pl-9 ${className}`}
    />
  </div>
);

export default SearchField;

import {type ReactNode, useId} from 'react';

import CheckIcon from '@/components/atoms/icons/CheckIcon';

const RadioGroup = <T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  appearance = 'cards',
  layout = 'stacked',
  disabled = false,
  hideLegend = false,
}: {
  legend: string;
  name: string;
  options: readonly {value: T; label: string; description?: string; icon?: ReactNode}[];
  value: T;
  onChange: (value: T) => void;
  appearance?: 'cards' | 'segmented';
  layout?: 'stacked' | 'responsive-columns';
  disabled?: boolean;
  hideLegend?: boolean;
}) => {
  const id = useId();
  const segmented = appearance === 'segmented';

  return (
    <fieldset disabled={disabled} className="min-w-0 disabled:opacity-60">
      <legend className={hideLegend ? 'sr-only' : 'mb-2 text-sm font-medium'}>{legend}</legend>
      <div
        className={
          segmented
            ? 'flex gap-1 rounded-xl border border-border-light bg-surface-inset p-1'
            : `space-y-2.5 ${layout === 'responsive-columns' ? 'lg:grid lg:grid-cols-2 lg:gap-2.5 lg:space-y-0' : ''}`
        }
      >
        {options.map(({value: optionValue, label, description, icon}) => {
          const labelId = id + '-' + optionValue;
          return (
            <label
              key={optionValue}
              className={
                segmented
                  ? 'group relative block min-w-0 flex-1 cursor-pointer has-disabled:cursor-not-allowed'
                  : 'group relative flex cursor-pointer items-center gap-3 rounded-2xl border border-border-light bg-surface-inset p-3.5 transition-colors hover:bg-surface active:scale-[0.99] has-checked:border-primary has-checked:bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-secondary has-disabled:cursor-not-allowed'
              }
            >
              <input
                type="radio"
                name={name}
                value={optionValue}
                checked={optionValue === value}
                onChange={() => onChange(optionValue)}
                aria-labelledby={labelId}
                aria-describedby={description ? labelId + '-description' : undefined}
                className="peer sr-only"
              />
              {icon && (
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface text-text-secondary group-has-checked:bg-primary/15 group-has-checked:text-primary"
                >
                  {icon}
                </span>
              )}
              <span
                className={
                  segmented
                    ? 'grid min-h-11 place-items-center rounded-lg px-1 text-sm font-medium text-text-secondary transition group-hover:text-text-primary group-active:scale-[0.98] peer-checked:bg-primary peer-checked:text-white peer-checked:shadow-md peer-checked:shadow-primary/35 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-secondary sm:min-h-9'
                    : 'flex-1 text-sm font-medium group-has-checked:font-semibold'
                }
              >
                <span id={labelId}>{label}</span>
                {description && (
                  <span
                    id={labelId + '-description'}
                    className="block text-xs font-normal text-text-secondary"
                  >
                    {description}
                  </span>
                )}
              </span>
              {!segmented && (
                <span
                  aria-hidden="true"
                  className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-text-muted text-transparent group-has-checked:border-primary group-has-checked:bg-primary group-has-checked:text-on-primary"
                >
                  <CheckIcon className="size-3" strokeWidth={3} />
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
};

export default RadioGroup;

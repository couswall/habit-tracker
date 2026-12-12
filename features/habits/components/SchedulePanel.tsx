import type {ReactNode} from 'react';

const SchedulePanel = ({children, summary}: {children: ReactNode; summary: string}) => (
  <div className="space-y-4 rounded-2xl border border-border-light bg-surface-inset p-3 sm:p-4 lg:rounded-none lg:border-0 lg:border-t lg:bg-transparent lg:px-0 lg:pt-4 lg:pb-0">
    {children}
    <div className="flex items-start gap-2 pt-2 text-xs text-text-secondary">
      <span
        aria-hidden="true"
        className="relative mt-px size-3.5 shrink-0 rounded-full border border-primary before:absolute before:top-0.5 before:left-1.5 before:h-1.5 before:w-1 before:border-b before:border-l before:border-primary"
      />
      <p>
        Your schedule:{' '}
        <span role="status" className="font-medium text-text-primary">
          {summary}
        </span>
      </p>
    </div>
  </div>
);

export default SchedulePanel;

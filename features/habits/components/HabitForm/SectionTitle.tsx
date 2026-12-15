import type {ReactNode} from 'react';

const SectionTitle = ({children}: {children: ReactNode}) => (
  <h2 className="hidden text-xs font-semibold tracking-[0.08em] text-text-secondary uppercase lg:block">
    {children}
  </h2>
);

export default SectionTitle;

import type {ReactNode, SVGProps} from 'react';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>;

const Icon = ({
  children,
  className = 'size-4',
  strokeWidth = 2,
  ...props
}: IconProps & {children: ReactNode}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    {children}
  </svg>
);

export default Icon;

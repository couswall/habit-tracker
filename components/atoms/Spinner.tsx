const sizes = {
  sm: 'size-4 border-2',
  md: 'size-5 border-2',
  lg: 'size-16 border-4',
};

const Spinner = ({
  size = 'md',
  className = '',
}: {
  size?: keyof typeof sizes;
  className?: string;
}) => (
  <span
    aria-hidden="true"
    className={`inline-block shrink-0 animate-spin rounded-full border-current/25 border-t-current ${sizes[size]} ${className}`}
  />
);

export default Spinner;

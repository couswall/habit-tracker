import Icon, {type IconProps} from '@/components/atoms/icons/Icon';

const SearchIcon = (props: IconProps) => (
  <Icon {...props}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="m15 15 5 5" />
  </Icon>
);

export default SearchIcon;

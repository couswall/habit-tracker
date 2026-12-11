import Icon, {type IconProps} from '@/components/atoms/icons/Icon';

const PlusIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export default PlusIcon;

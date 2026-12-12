import Icon, {type IconProps} from '@/components/atoms/icons/Icon';

const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M18 6L6 18M6 6l12 12" />
  </Icon>
);

export default CloseIcon;

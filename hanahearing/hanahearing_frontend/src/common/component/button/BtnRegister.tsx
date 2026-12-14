import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for registration<br/>
 * .btn-primary .color-2
 */
export default function BtnRegister({
  size,
  title,
  onClick = () => {},
  icon,
  className = '',
}: BtnType) {
  // Set size
  switch (size) {
    case 'lg':
      className += ' btn_md';
      break;
    case 'md':
      className += ' btn_sm';
      break;
    case 'sm':
      className += ' btn_xs';
      break;
  }

  return (
    <Btn
      title={title ?? '등록'}
      icon={icon}
      className={'btn-primary color-2' + className}
      onClick={onClick}
    />
  );
}

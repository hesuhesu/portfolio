import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for toggle modify, edit, etc...<br/>
 * .btn-light .color-2
 */
export default function BtnEdit({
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
      title={title ?? '수정'}
      icon={icon}
      className={'btn-light color-2' + className}
      onClick={onClick}
    />
  );
}

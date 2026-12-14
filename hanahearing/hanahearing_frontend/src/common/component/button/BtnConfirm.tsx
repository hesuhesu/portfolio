import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for confirm, select, etc...<br/>
 * .btn-primary
 */
export default function BtnConfirm({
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
      title={title ?? '확인'}
      icon={icon}
      className={'btn-primary' + className}
      onClick={onClick}
    />
  );
}

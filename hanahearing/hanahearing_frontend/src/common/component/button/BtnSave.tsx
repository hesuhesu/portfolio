import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for payment, save, order, deposit, etc...<br/>
 * .btn-primary .color-3
 */
export default function BtnSave({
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
      title={title ?? '저장'}
      icon={icon}
      className={'btn-primary color-3' + className}
      onClick={onClick}
    />
  );
}

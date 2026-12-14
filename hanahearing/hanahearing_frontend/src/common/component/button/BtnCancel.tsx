import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for cancel<br/>
 * .btn-light .color-4
 */
export default function BtnCancel({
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
      title={title ?? '취소'}
      icon={icon}
      className={'btn-light color-4' + className}
      onClick={onClick}
    />
  );
}

import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for inventory manage, customer info, etc...<br/>
 * .btn-success
 */
export default function BtnFunc2({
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
      title={title}
      icon={icon}
      className={'btn-success' + className}
      onClick={onClick}
    />
  );
}

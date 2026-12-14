import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for add action while edit or print, etc...<br/>
 * .btn-light .color-3
 */
export default function BtnFunc1({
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
      className={'btn-light color-3' + className}
      onClick={onClick}
    />
  );
}

import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for navigate<br/>
 * .btn-light
 */
export default function BtnNavigate({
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
      title={title ?? '목록'}
      icon={icon}
      className={'btn-light' + className}
      onClick={onClick}
    />
  );
}

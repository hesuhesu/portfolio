import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for deactivate<br/>
 * .btn-dark
 */
export default function BtnDeactivate({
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
      title={title ?? '비활성화'}
      icon={icon}
      className={'btn-dark' + className}
      onClick={onClick}
    />
  );
}

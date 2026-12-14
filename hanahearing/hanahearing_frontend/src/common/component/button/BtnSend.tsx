import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for sent text message<br/>
 * .btn-warning
 */
export default function BtnSend({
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
      title={title ?? '문자 발송'}
      icon={icon}
      className={'btn-warning' + className}
      onClick={onClick}
    />
  );
}

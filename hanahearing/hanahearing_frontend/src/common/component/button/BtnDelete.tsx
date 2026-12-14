import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for delete<br/>
 * .btn-danger
 */
export default function BtnDelete({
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
      title={title ?? '삭제'}
      icon={icon}
      className={'btn-danger' + className}
      onClick={onClick}
    />
  );
}

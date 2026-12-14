import Btn from './Btn';
import { BtnType } from './interface';

/**
 * button for search action<br/>
 * .btn-success .color-2
 */
export default function BtnSearch({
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
      title={title ?? '검색'}
      icon={icon ?? (!title ? 'icon_search.svg' : undefined)}
      className={'btn-success color-2' + className}
      onClick={onClick}
    />
  );
}

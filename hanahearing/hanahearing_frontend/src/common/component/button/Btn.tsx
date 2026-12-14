import { DefaultBtnType } from './interface';

export default function Btn({
  title,
  onClick = () => {},
  className = '',
  icon,
}: DefaultBtnType) {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {icon && (
        <img src={process.env.PUBLIC_URL + `/assets/icons/${icon}`} alt="" />
      )}
      {title ?? 'title'}
    </button>
  );
}

export interface DefaultBtnType {
  title?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => any;
  className?: string;
  icon?: string;
  backgroundColor?: string;
  color?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  fontSize?: string;
  cursor?: string;
  border?: string;
  width?: string;
  height?: string;
}

export interface BtnType extends DefaultBtnType {
  size: 'lg' | 'md' | 'sm';
}

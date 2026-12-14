const TotalBtn = ({
  btnText,
  className,
  onClick,
  onMouseDown,
  disabled = false,
  type = 'button',
  ref = null,
}: {
  className?: string;
  btnText?: string;
  onClick?: (e?: any) => void;
  onMouseDown?: (e?: any) => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ref?: React.Ref<HTMLButtonElement> | null;
}) => {
  return (
    <button
      className={`basic_btn ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
      onMouseDown={onMouseDown}
    >
      {btnText}
    </button>
  );
};
export default TotalBtn;

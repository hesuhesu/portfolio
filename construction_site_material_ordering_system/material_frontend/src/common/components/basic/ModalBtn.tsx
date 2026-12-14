const ModalBtn = ({
  btnText,
  className,
  disabled,
  onClick,
  type = 'button',
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}) => {
  return (
    <button
      type={type}
      className={`modal_btn ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {btnText}
    </button>
  );
};
export default ModalBtn;

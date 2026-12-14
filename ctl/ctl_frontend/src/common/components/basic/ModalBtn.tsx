const ModalBtn = ({
  btnText,
  className,
  onClick,
  type = 'button',
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}) => {
  return (
    <button type={type} className={`modal_btn ${className}`} onClick={onClick}>
      {btnText}
    </button>
  );
};
export default ModalBtn;

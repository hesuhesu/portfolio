const ModalBtnPublish = ({
  btnText,
  className,
  onClick,
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
}) => {
  return (
    <button className={`modal_btn ${className}`} onClick={onClick}>
      {btnText}
    </button>
  );
};
export default ModalBtnPublish;

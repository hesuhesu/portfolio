const TotalBtnPublish = ({
  btnText,
  className,
  onClick,
  disabled = false,
}: {
  className?: string;
  btnText?: string;
  onClick?: (e: any) => void;
  disabled?: boolean;
}) => {
  return (
    <button
      className={`basic_btn ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {btnText}
    </button>
  );
};
export default TotalBtnPublish;

const LoginBtnPublish = ({
  btnText,
  className,
  onClick,
  disabled = false,
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
  disabled?: boolean;
}) => {
  return (
    <button
      className={`login_btn ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {btnText}
    </button>
  );
};

export default LoginBtnPublish;

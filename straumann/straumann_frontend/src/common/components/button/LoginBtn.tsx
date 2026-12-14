const LoginBtn = ({
  btnText,
  className,
  onClick,
  type = 'button',
  disabled = false,
}: {
  className?: string;
  btnText?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}) => {
  return (
    <button
      className={`login_btn ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {btnText}
    </button>
  );
};
export default LoginBtn;

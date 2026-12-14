import React, { useState } from 'react';

const PwInputGroupublish = ({
  className,
  pwLabelText,
  placeholder,
  showErrorText = false,
}: {
  className?: string;
  pwLabelText?: string;
  placeholder?: string;
  showErrorText?: boolean;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className={`input_group ${className}`}>
      <span>{pwLabelText}</span>
      <div className='input_pw_group'>
        <input
          className='my_input pw'
          placeholder={placeholder}
          type={showPassword ? 'text' : 'password'}
        />
        <span
          className='pw_icon'
          role='button'
          onClick={() => setShowPassword(!showPassword)}
        >
          <img
            src={
              showPassword
                ? `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-closed-icon.png`
                : `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-open-icon.png`
            }
            alt={showPassword ? 'Hide password' : 'Show password'}
          />
        </span>
      </div>
      {showErrorText && (
        <p className='error_text'>
          비밀번호가 올바르지 않습니다. 다시 입력 해주세요.
        </p>
      )}
    </div>
  );
};

export default PwInputGroupublish;

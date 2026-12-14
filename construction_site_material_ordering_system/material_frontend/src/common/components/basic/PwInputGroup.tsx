import React, { useState } from 'react';
import { Control, useController } from 'react-hook-form';

interface PwInputGroupProps {
  control: Control<any>;
  name: string;
  className?: string;
  pwLabelText?: string;
  placeholder?: string;
  disabled?: boolean;
  showErrorText?: string;
}

const PwInputGroup: React.FC<PwInputGroupProps> = ({
  control,
  name,
  className = '',
  pwLabelText,
  placeholder,
  disabled = false,
  showErrorText = '',
}) => {
  const [showPassword, setShowPassword] = useState(false);

  // react-hook-form 컨트롤러 연결
  const {
    field: { value, onChange, onBlur, ref },
  } = useController({ name, control });

  return (
    <div className={`input_group ${className}`}>
      <span>{pwLabelText}</span>
      <div className='input_pw_group'>
        <input
          className='my_input pw'
          placeholder={placeholder}
          type={showPassword ? 'text' : 'password'}
          disabled={disabled}
          value={value ?? ''} // undefined 방지
          onChange={onChange}
          onBlur={onBlur}
          ref={ref}
        />
        <span
          className='pw_icon'
          role='button'
          onClick={() => {
            if (!disabled) setShowPassword(!showPassword);
          }}
        >
          <img
            src={
              !showPassword
                ? `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-closed-icon.png`
                : `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-open-icon.png`
            }
            alt={showPassword ? 'Hide password' : 'Show password'}
          />
        </span>
      </div>
      {/** 비밀번호가 올바르지 않습니다. 다시 입력 해주세요. */}
      {showErrorText && <p className='error_text'>{showErrorText}</p>}
    </div>
  );
};

export default PwInputGroup;

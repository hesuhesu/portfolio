import { useController } from 'react-hook-form';

const InputBtnGroup = ({
  control,
  name,
  className,
  labeltext,
  Placeholder,
  btnClass,
  btnText,
  inputClass,
  requiredShow = false,
  onClick,
  disabled,
  type = 'button',
  secondText = '',
}: {
  control: any;
  name: string;
  className?: string;
  labeltext?: string;
  Placeholder?: string;
  btnClass?: string;
  btnText?: string;
  inputClass?: string;
  requiredShow?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  secondText?: string;
}) => {
  const { field } = useController({ name, control });
  return (
    <div className={`input_group ${className}`}>
      <span>
        {labeltext}
        {requiredShow && <span className='required'>*</span>}
      </span>
      {secondText && (
        <span className='guide_text red-font ft-15px ml-10px'>
          {secondText}
        </span>
      )}
      <div className='input_btn_group'>
        <input
          type='text'
          {...field}
          className={`my_input ${inputClass}`}
          placeholder={Placeholder}
          disabled={disabled}
        />
        <button
          className={`input_btn ${btnClass}`}
          type={type}
          onClick={onClick}
        >
          {btnText}
        </button>
      </div>
    </div>
  );
};

export default InputBtnGroup;

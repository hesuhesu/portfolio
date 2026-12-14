import { Control, useController } from 'react-hook-form';

interface TextInputGroupProps {
  control: Control<any>;
  name: string;
  className?: string;
  inputClass?: string;
  labeltext?: string;
  Placeholder?: string;
  requiredShow?: boolean;
  disabled?: boolean;
}

const TextInputGroup = ({
  control,
  name,
  className = '',
  labeltext,
  inputClass,
  Placeholder,
  requiredShow = false,
  disabled = false,
}: TextInputGroupProps) => {
  const { field } = useController({ name, control });

  return (
    <div className={`input_group ${className}`}>
      <span>
        {labeltext}
        {requiredShow && <span className='required'>*</span>}
      </span>
      <input
        type='text'
        {...field} // value, onChange, onBlur, ref 모두 자동 연결
        placeholder={Placeholder}
        className={`my_input ${inputClass}`}
        disabled={disabled}
      />
    </div>
  );
};

export default TextInputGroup;

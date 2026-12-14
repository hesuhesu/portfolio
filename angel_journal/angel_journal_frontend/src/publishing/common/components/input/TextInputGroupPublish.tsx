const TextInputGroupPublish = ({
  className,
  labeltext,
  Placeholder,
  requiredShow = false,
  disabled = false,
  inputClass,
}: {
  className?: string;
  labeltext?: string;
  Placeholder?: string;
  requiredShow?: boolean;
  disabled?: boolean;
  inputClass?: string;
}) => {
  return (
    <div className={`input_group ${className}`}>
      <span>
        {labeltext}
        {requiredShow && <span className='required'>*</span>}
      </span>
      <input
        type='text'
        className={`my_input ${inputClass}`}
        placeholder={Placeholder}
        disabled={disabled}
      />
    </div>
  );
};

export default TextInputGroupPublish;

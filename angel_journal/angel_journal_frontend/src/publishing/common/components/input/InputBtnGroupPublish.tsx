const InputBtnGroupPublish = ({
  className,
  labeltext,
  Placeholder,
  btnClass,
  inputClass,
  btnText,
  requiredShow = false,
  disabled = false,
}: {
  className?: string;
  labeltext?: string;
  Placeholder?: string;
  btnClass?: string;
  inputClass?: string;
  btnText?: string;
  requiredShow?: boolean;
  disabled?: boolean;
}) => {
  return (
    <div className={`input_group ${className}`}>
      <span>
        {labeltext}
        {requiredShow && <span className='required'>*</span>}
      </span>
      <div className='input_btn_group'>
        <input
          type='text'
          className={`my_input ${inputClass}`}
          placeholder={Placeholder}
          disabled={disabled}
        />
        <button className={`input_btn ${btnClass}`}>{btnText}</button>
      </div>
    </div>
  );
};

export default InputBtnGroupPublish;

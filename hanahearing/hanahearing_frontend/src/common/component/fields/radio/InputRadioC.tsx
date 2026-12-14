import { FieldValues } from 'react-hook-form';

export interface OptionRadioType {
  label: string;
  id: string;
  value: any;
  checked: boolean;
  clickHandler?: (value: any) => any;
  disabled?: boolean;
}

type Props<T extends FieldValues> = {
  options: OptionRadioType[];
  wrapperClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  labelPosition?: 'fore' | 'rear' | 'none';
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputRadioC<T extends FieldValues>(props: Props<T>) {
  const {
    options,
    wrapperClassName = '',
    inputClassName = '',
    labelClassName = '',
    labelPosition = 'rear',
  } = props;
  return (
    <>
      {options.map((el) => (
        <div className={`form-check ${wrapperClassName}`}>
          {labelPosition === 'fore' && (
            <label
              className={`form-check-label ${labelClassName}`}
              htmlFor={el.id}
            >
              {el.label}
            </label>
          )}
          <input
            {...props}
            className={`form-check-input ${inputClassName}`}
            type="radio"
            id={el.id}
            checked={el.checked}
            onChange={() => el.clickHandler && el.clickHandler(el.value)}
            disabled={el.disabled}
          />
          {labelPosition === 'rear' && (
            <label
              className={`form-check-label ${labelClassName}`}
              htmlFor={el.id}
            >
              {el.label}
            </label>
          )}
        </div>
      ))}
    </>
  );
}

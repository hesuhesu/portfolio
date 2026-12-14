import { FieldValues } from 'react-hook-form';

export interface OptionCheckType {
  label: string;
  id: string;
  checked: boolean;
  clickHandler?: (flag: boolean) => any;
  disabled?: boolean;
}

type Props<T extends FieldValues> = {
  options: OptionCheckType[];
  wrapperClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  labelPosition?: 'fore' | 'rear' | 'none';
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputCheckC<T extends FieldValues>(props: Props<T>) {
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
            type="checkbox"
            id={el.id}
            checked={el.checked}
            onChange={(e) =>
              el.clickHandler && el.clickHandler(e.target.checked)
            }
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

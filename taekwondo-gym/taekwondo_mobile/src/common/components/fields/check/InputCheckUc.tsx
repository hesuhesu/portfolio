import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

interface OptionType {
  label: string;
  id: string;
  checked: boolean;
  clickHandler?: (flag: boolean) => any;
  disabled?: boolean;
}

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  options: OptionType[];
  wrapperClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  labelPosition?: 'fore' | 'rear' | 'none';
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputCheckUc<T extends FieldValues>(props: Props<T>) {
  const {
    control,
    name,
    options,
    wrapperClassName = '',
    inputClassName = '',
    labelClassName = '',
    labelPosition = 'rear',
  } = props;

  const { field } = useController({ control: control, name: name });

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
            {...field}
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

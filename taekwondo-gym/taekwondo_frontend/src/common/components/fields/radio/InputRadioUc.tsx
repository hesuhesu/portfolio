import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

interface OptionType {
  label: string;
  id: string;
  value: any;
  checked: boolean;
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

export default function InputRadioUc<T extends FieldValues>(props: Props<T>) {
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
            type="radio"
            id={el.id}
            checked={el.checked}
            onChange={() => field.onChange(el.value)}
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

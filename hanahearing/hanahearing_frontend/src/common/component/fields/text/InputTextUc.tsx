import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  className?: string;
  defaultValue?: string;
  rules?: any; // <- rules prop 추가
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputTextUc<T extends FieldValues>(props: Props<T>) {
  const { control, name, className, defaultValue, rules } = props;
  const { field } = useController({
    control: control,
    name: name,
    defaultValue: (defaultValue ?? '') as any,
    rules,
  });

  return (
    <input
      {...field}
      value={field.value ?? ''}
      type="text"
      {...props}
      className={`form-control ${className || ''}`}
    />
  );
}

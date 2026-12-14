import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  children: React.ReactNode;
  className?: string;
  rules?: any; // <- rules prop 추가
} & React.InputHTMLAttributes<HTMLSelectElement>;

export default function InputSelectUc<T extends FieldValues>(props: Props<T>) {
  const { control, name, className, children, rules, onChange, ...rest } =
    props;

  const { field } = useController({ control: control, name: name, rules });

  return (
    <select
      {...field}
      {...rest}
      className={`form-select ${className || ''}`}
      onChange={(e) => {
        field.onChange(e);
        onChange?.(e);
      }}
    >
      {children}
    </select>
  );
}

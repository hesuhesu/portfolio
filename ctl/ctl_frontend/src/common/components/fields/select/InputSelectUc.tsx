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
} & React.InputHTMLAttributes<HTMLSelectElement>;

export default function InputSelectUc<T extends FieldValues>(props: Props<T>) {
  const { control, name, className, children } = props;

  const { field } = useController({ control: control, name: name });

  return (
    <select {...field} {...props} className={`form-select ${className || ''}`}>
      {children}
    </select>
  );
}

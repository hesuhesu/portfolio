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
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function InputTextUc<T extends FieldValues>(props: Props<T>) {
  const { control, name, className } = props;
  const { field } = useController({ control: control, name: name });

  return (
    <input
      {...field}
      {...props}
      type="text"
      className={`form-control ${className || ''}`}
    />
  );
}

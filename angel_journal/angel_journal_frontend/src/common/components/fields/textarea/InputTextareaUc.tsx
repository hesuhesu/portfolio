import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  rows?: number;
  className?: string;
} & React.InputHTMLAttributes<HTMLTextAreaElement>;

export default function InputTextareaUc<T extends FieldValues>(
  props: Props<T>,
) {
  const { control, name, rows, className } = props;
  const { field } = useController({ control: control, name: name });

  return (
    <textarea
      {...field}
      {...props}
      className={`form-control ${className || ''}`}
      rows={rows ?? 1}
    ></textarea>
  );
}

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
  rules?: any; // <- rules prop 추가
} & React.InputHTMLAttributes<HTMLTextAreaElement>;

export default function InputTextareaUc<T extends FieldValues>(
  props: Props<T>,
) {
  const { control, name, rows, className, rules } = props;
  const { field } = useController({ control: control, name: name, rules });

  return (
    <textarea
      {...field}
      value={field.value ?? ''}
      {...props}
      className={`form-control ${className || ''}`}
      rows={rows ?? 1}
    ></textarea>
  );
}

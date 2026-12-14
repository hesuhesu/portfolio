import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';

interface Props<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  className?: string;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
}

export default function InputCommaField<T extends FieldValues>({
  control,
  name,
  className = '',
  placeholder,
  readOnly = false,
  disabled = false,
}: Props<T>) {
  const { field } = useController({
    control,
    name,
  });

  const formatNumber = (value: number | string | null | undefined) => {
    if (value === null || value === undefined || value === '') return '';
    return Number(value).toLocaleString();
  };

  const parseNumber = (value: string) => {
    return Number(value.replace(/,/g, '')) || 0;
  };

  return (
    <input
      type="text"
      className={`form-control text-end ${className}`}
      value={formatNumber(field.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      disabled={disabled}
      onChange={(e) => {
        const rawValue = e.target.value;
        const numericValue = parseNumber(rawValue);

        field.onChange(numericValue);
      }}
      onBlur={field.onBlur}
    />
  );
}

import { Control, useController } from 'react-hook-form';
import { Toggle } from './Toggle';

interface ToggleFieldProps {
  name: string;
  control: Control<any>;
  label?: string;
  disable: boolean;
}

export const ToggleField: React.FC<ToggleFieldProps> = ({
  name,
  control,
  label,
  disable = false,
}) => {
  const { field } = useController({ name, control });

  return (
    <Toggle
      label={label}
      value={field.value}
      onChange={field.onChange}
      disable={disable}
    />
  );
};

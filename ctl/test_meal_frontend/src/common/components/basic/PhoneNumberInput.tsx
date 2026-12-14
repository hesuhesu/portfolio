import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import {
  formatPhoneNumber,
  getMaxPhoneDigitLength,
  stripPhoneDigits,
} from '../../utils/format';

type PhoneNumberInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  className?: string;
  placeholder?: string;
};

const PhoneNumberInput = <T extends FieldValues>({
  control,
  name,
  className = 'my_input',
  placeholder = '연락처를 입력해 주세요.',
}: PhoneNumberInputProps<T>) => (
  <Controller
    control={control}
    name={name}
    render={({ field }) => (
      <input
        type='text'
        inputMode='numeric'
        className={className}
        placeholder={placeholder}
        value={formatPhoneNumber(String(field.value ?? ''))}
        onChange={(e) => {
          const digits = stripPhoneDigits(e.target.value);
          field.onChange(digits.slice(0, getMaxPhoneDigitLength(digits)));
        }}
        onBlur={field.onBlur}
        ref={field.ref}
      />
    )}
  />
);

export default PhoneNumberInput;

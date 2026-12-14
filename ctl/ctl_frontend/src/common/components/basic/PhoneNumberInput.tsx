import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';
import {
  MAX_PHONE_DIGIT_LENGTH,
  stripPhoneDigits,
} from '../../utils/format';

type PhoneNumberInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  id?: string;
  className?: string;
  placeholder?: string;
};

/**
 * 전화번호 입력 — 숫자만·최대 11자리 (하이픈 없음)
 * 하이픈 표시는 formatPhoneNumber로 조회(비입력) 구간에서만 사용
 */
const PhoneNumberInput = <T extends FieldValues>({
  control,
  name,
  id,
  className = 'my_input',
  placeholder = '연락처를 입력해 주세요.',
}: PhoneNumberInputProps<T>) => (
  <Controller
    control={control}
    name={name}
    render={({ field }) => {
      const digits = stripPhoneDigits(String(field.value ?? '')).slice(
        0,
        MAX_PHONE_DIGIT_LENGTH,
      );

      return (
        <input
          type='text'
          inputMode='numeric'
          autoComplete='tel'
          id={id}
          className={className}
          placeholder={placeholder}
          value={digits}
          maxLength={MAX_PHONE_DIGIT_LENGTH}
          onChange={(e) => {
            field.onChange(
              stripPhoneDigits(e.target.value).slice(0, MAX_PHONE_DIGIT_LENGTH),
            );
          }}
          onBlur={field.onBlur}
          ref={field.ref}
        />
      );
    }}
  />
);

export default PhoneNumberInput;

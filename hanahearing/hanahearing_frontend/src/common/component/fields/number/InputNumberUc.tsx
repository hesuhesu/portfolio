import { NumberFormatValues } from 'react-number-format';
import {
  Control,
  FieldPath,
  FieldValues,
  useController,
} from 'react-hook-form';
import InputNumber from './InputNumber';

interface Props<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  className?: string;
  textAlign?: 'text-start' | 'text-center' | 'text-end';
  isAllowed?: (values: NumberFormatValues) => any;
  thousandSeparator?: boolean;
  allowLeadingZeros?: boolean;
  allowNegative?: boolean;
  disabled?: boolean;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  readOnly?: boolean;
}

/**
 * Uncontrolled-component 방식(react-hook-form 사용) number input
 * @param control - react-hook-form control
 * @param name - value 필드명
 * @param className - 추가 className
 * @param isAllow - 허용 validation
 * @param thousandSeparator - 천단위 콤마
 * @param allowLeadingZeros - 첫글자 0 허용
 * @param allowNegative - 음수 허용
 * @param disabled - disabled
 * @param prefix - 접두 문자열
 * @param suffix - 접미 문자열
 */
export default function InputNumberUc<T extends FieldValues>({
  control,
  name,
  className,
  textAlign = 'text-end',
  isAllowed,
  thousandSeparator = true,
  allowLeadingZeros = false,
  allowNegative = true,
  disabled = false,
  prefix,
  suffix,
  placeholder,
  readOnly = false,
}: Props<T>) {
  const { field } = useController({ control: control, name: name });

  return (
    <InputNumber
      value={field.value ?? ''}
      onValueChange={(values) => {
        field.onChange(values.floatValue);
      }}
      className={`form-control ${textAlign} ${className}`}
      isAllowed={isAllowed}
      thousandSeparator={thousandSeparator}
      allowLeadingZeros={allowLeadingZeros}
      allowNegative={allowNegative}
      displayType={'input'}
      disabled={disabled}
      prefix={prefix}
      suffix={suffix}
      placeholder={placeholder}
      readOnly={readOnly}
    />
  );
}

import { NumberFormatValues } from 'react-number-format';
import InputNumber from './InputNumber';

interface Props {
  onChange: (value: any) => void;
  value: number | string;
  className?: string;
  isAllowed?: (values: NumberFormatValues) => any;
  thousandSeparator?: boolean;
  allowLeadingZeros?: boolean;
  allowNegative?: boolean;
  disabled?: boolean;
  prefix?: string;
  suffix?: string;
}

/**
 * Controlled-component 방식 number input
 * @param value - 기본값
 * @param onChange - onChange Handler
 * @param className - 추가 className
 * @param isAllow - 허용 validation
 * @param thousandSeparator - 천단위 콤마
 * @param allowLeadingZeros - 첫글자 0 허용
 * @param allowNegative - 음수 허용
 * @param disabled - disabled
 * @param prefix - 접두 문자열
 * @param suffix - 접미 문자열
 */
export default function InputNumberC({
  value,
  onChange,
  className = '',
  isAllowed,
  thousandSeparator = true,
  allowLeadingZeros = false,
  allowNegative = true,
  disabled,
  prefix,
  suffix,
}: Props) {
  return (
    <InputNumber
      value={value}
      onValueChange={(values) => {
        onChange && onChange(values.floatValue);
      }}
      className={`form-control text-end ${className}`}
      isAllowed={isAllowed}
      thousandSeparator={thousandSeparator}
      allowLeadingZeros={allowLeadingZeros}
      allowNegative={allowNegative}
      displayType={'input'}
      disabled={disabled}
      prefix={prefix}
      suffix={suffix}
    />
  );
}

import { KeyboardEventHandler } from 'react';
import { NumberFormatValues } from 'react-number-format';
import InputNumber from './InputNumber';

interface Props {
  onChange: (value: number) => void;
  value: number | string;
  className?: string;
  textAlign?: 'text-start' | 'text-center' | 'text-end';
  isAllowed?: (values: NumberFormatValues) => any;
  thousandSeparator?: boolean;
  allowLeadingZeros?: boolean;
  allowNegative?: boolean;
  disabled?: boolean;
  prefix?: string;
  suffix?: string;
  tabIndex?: number;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  'data-bulk-apply-price'?: string;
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
  textAlign = 'text-end',
  isAllowed,
  thousandSeparator = true,
  allowLeadingZeros = false,
  allowNegative = true,
  disabled,
  prefix,
  suffix,
  tabIndex,
  onKeyDown,
  'data-bulk-apply-price': dataBulkApplyPrice,
}: Props) {
  return (
    <InputNumber
      value={value}
      onValueChange={(values) => {
        onChange && onChange(values.floatValue ?? 0);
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
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      data-bulk-apply-price={dataBulkApplyPrice}
    />
  );
}

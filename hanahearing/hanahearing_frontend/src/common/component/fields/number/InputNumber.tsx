import { KeyboardEventHandler } from 'react';
import { NumberFormatValues, NumericFormat } from 'react-number-format';

interface Props {
  defaultValue?: number | string;
  onValueChange?: (value: NumberFormatValues) => any;
  className?: string;
  isAllowed?: (values: NumberFormatValues) => any;
  thousandSeparator?: boolean;
  allowLeadingZeros?: boolean;
  allowNegative?: boolean;
  displayType: 'input' | 'text';
  disabled?: boolean;
  decimalScale?: number;
  value?: number | string;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  readOnly?: boolean;
  tabIndex?: number;
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  'data-bulk-apply-price'?: string;
}

/**
 * This is base component.<br/>
 * Please do not use this component, and instead use InputNumberC, InputNumberUc, DisplayNumber.
 */
export default function InputNumber({
  defaultValue,
  onValueChange,
  className,
  isAllowed,
  thousandSeparator,
  allowLeadingZeros,
  allowNegative,
  displayType,
  disabled,
  decimalScale,
  value,
  prefix,
  suffix,
  placeholder,
  readOnly = false,
  tabIndex,
  onKeyDown,
  'data-bulk-apply-price': dataBulkApplyPrice,
}: Props) {
  return (
    <NumericFormat
      defaultValue={defaultValue}
      onValueChange={(values) => onValueChange && onValueChange(values)}
      className={className}
      isAllowed={isAllowed}
      thousandSeparator={thousandSeparator}
      allowLeadingZeros={allowLeadingZeros}
      allowNegative={allowNegative}
      displayType={displayType}
      disabled={disabled}
      decimalScale={decimalScale}
      value={value}
      prefix={prefix}
      suffix={suffix}
      placeholder={placeholder}
      readOnly={readOnly}
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      data-bulk-apply-price={dataBulkApplyPrice}
    />
  );
}

import InputNumber from './InputNumber';

interface Props {
  value: number | string;
  className?: string;
  thousandSeparator?: boolean;
  decimalScale?: number;
  prefix?: string;
  suffix?: string;
}

/**
 * 숫자 표시
 * @param value - 기본값
 * @param className - 추가 className
 * @param thousandSeparator - 천단위 콤마(기본: true)
 * @param decimalScale - 소수점 자리수 제한(기본: 2)
 * @param prefix - 접두 문자열
 * @param suffix - 접미 문자열
 */
export default function DisplayNumber({
  value,
  className = '',
  thousandSeparator = true,
  decimalScale,
  prefix,
  suffix,
}: Props) {
  return (
    <InputNumber
      value={value}
      className={`text-end ${className}`}
      thousandSeparator={thousandSeparator}
      displayType={'text'}
      decimalScale={decimalScale}
      prefix={prefix}
      suffix={suffix}
    />
  );
}

import {
  DEFAULT_RESERVE_PURPOSE,
  RESERVE_PURPOSE_GENERAL_OPTIONS,
  RESERVE_PURPOSE_TOP_LEVEL_OPTIONS,
} from '../../../constants/reservePurpose';

type Props = {
  value: number;
  onChange: (value: number) => void;
  className?: string;
};

/** 예약 목적 공통 select — 일반 하위 optgroup + 소리조절/수리/출장 */
export default function ReservePurposeSelect({
  value,
  onChange,
  className = 'form-select',
}: Props) {
  return (
    <select
      className={className}
      value={String(value ?? DEFAULT_RESERVE_PURPOSE)}
      onChange={(e) => onChange(Number(e.target.value))}
    >
      <optgroup label="일반">
        {RESERVE_PURPOSE_GENERAL_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </optgroup>
      {RESERVE_PURPOSE_TOP_LEVEL_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

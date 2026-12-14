import {
  DEFAULT_RESERVE_PURPOSE,
  isGeneralPurpose,
  RESERVE_PURPOSE_GENERAL_OPTIONS,
  RESERVE_PURPOSE_TOP_LEVEL_RADIO,
} from '../../../constants/reservePurpose';

type Props = {
  value: number;
  onChange: (value: number) => void;
};

/** 고객조회 예약 목적 — 일반(하위 select) + 소리조절/수리/출장 라디오 한 줄 */
export default function ReservePurposeRadioRow({ value, onChange }: Props) {
  const purpose = value >= 1 && value <= 11 ? value : DEFAULT_RESERVE_PURPOSE;
  const generalSelected = isGeneralPurpose(purpose);
  const generalSelectValue = isGeneralPurpose(purpose)
    ? purpose
    : DEFAULT_RESERVE_PURPOSE;
  const radioGroupName = 'reserve-purpose-top';

  return (
    <div className="d-flex align-items-center gap-25px flex-wrap">
      <div className="form-check m-0">
        <input
          className="form-check-input"
          type="radio"
          id="reserve-purpose-general"
          name={radioGroupName}
          checked={generalSelected}
          onChange={() =>
            onChange(generalSelected ? purpose : DEFAULT_RESERVE_PURPOSE)
          }
        />
        <label className="form-check-label" htmlFor="reserve-purpose-general">
          일반
        </label>
      </div>

      <select
        className="form-select"
        style={{ width: 'auto', minWidth: '160px', maxWidth: '220px' }}
        value={String(generalSelectValue)}
        disabled={!generalSelected}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="일반 예약 목적 상세"
      >
        {RESERVE_PURPOSE_GENERAL_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label.replace(/^일반-/, '')}
          </option>
        ))}
      </select>

      {RESERVE_PURPOSE_TOP_LEVEL_RADIO.map((o) => (
        <div key={o.value} className="form-check m-0">
          <input
            className="form-check-input"
            type="radio"
            id={`reserve-purpose-${o.value}`}
            name={radioGroupName}
            checked={purpose === o.value}
            onChange={() => onChange(o.value)}
          />
          <label
            className="form-check-label"
            htmlFor={`reserve-purpose-${o.value}`}
          >
            {o.label}
          </label>
        </div>
      ))}
    </div>
  );
}

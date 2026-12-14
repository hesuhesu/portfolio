import {
  CustomerListeningRecordFilter,
  LISTENING_RECORD_FILTER_OPTIONS,
  LISTENING_RECORD_TAB_OPTIONS,
  CustomerListeningRecordTab,
} from '../../interface/listeningRecord';
import './listening-record-filter-bar.css';

type Props = {
  periodValue: CustomerListeningRecordFilter;
  tabValue: CustomerListeningRecordTab;
  onPeriodChange: (filter: CustomerListeningRecordFilter) => void;
  onTabChange: (tab: CustomerListeningRecordTab) => void;
};

type SegmentGroupProps<T extends string> = {
  label: string;
  name: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
};

/** 라디오 세그먼트 칩 그룹 */
function FilterSegmentGroup<T extends string>({
  label,
  name,
  value,
  options,
  onChange,
}: SegmentGroupProps<T>) {
  return (
    <div
      className="listening-record-filter-bar__group"
      role="radiogroup"
      aria-label={label}
    >
      <span className="listening-record-filter-bar__label">{label}</span>
      <div className="listening-record-filter-bar__segment">
        {options.map((option) => {
          const isActive = value === option.value;
          const inputId = `${name}-${option.value}`;

          return (
            <span key={option.value}>
              <input
                className="visually-hidden"
                type="radio"
                id={inputId}
                name={name}
                checked={isActive}
                onChange={() => onChange(option.value)}
              />
              <label
                htmlFor={inputId}
                className={`listening-record-filter-bar__option ${
                  isActive ? 'listening-record-filter-bar__option--active' : ''
                }`}
              >
                {option.label}
              </label>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** 청취기록 실전/연습 + 기간 필터 */
export default function ListeningRecordFilterBar({
  periodValue,
  tabValue,
  onPeriodChange,
  onTabChange,
}: Props) {
  return (
    <div className="listening-record-filter-bar">
      <div className="listening-record-filter-bar__main">
        <div className="listening-record-filter-bar__brand">
          <div className="listening-record-filter-bar__brand-icon" aria-hidden>
            <img
              src={
                process.env.PUBLIC_URL + '/assets/icons/ico_hearing_active.svg'
              }
              alt=""
            />
          </div>
          <div>
            <div className="listening-record-filter-bar__title">
              청취기록 조회
            </div>
            <div className="listening-record-filter-bar__subtitle">
              실전·연습 기록을 기간별로 확인합니다
            </div>
          </div>
        </div>

        <div className="listening-record-filter-bar__controls">
          <FilterSegmentGroup
            label="구분"
            name="listeningRecordTab"
            value={tabValue}
            options={LISTENING_RECORD_TAB_OPTIONS}
            onChange={onTabChange}
          />

          <span className="listening-record-filter-bar__divider" aria-hidden />

          <FilterSegmentGroup
            label="조회 기간"
            name="listeningRecordPeriod"
            value={periodValue}
            options={LISTENING_RECORD_FILTER_OPTIONS}
            onChange={onPeriodChange}
          />
        </div>
      </div>
    </div>
  );
}

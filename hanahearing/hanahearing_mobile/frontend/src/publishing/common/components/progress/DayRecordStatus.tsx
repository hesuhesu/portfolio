interface DayRecordStatusProps {
  current: number;
  total: number;
}

const DayRecordStatus = ({ current, total }: DayRecordStatusProps) => {
  const RADIUS = 21;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

  const isComplete = total > 0 && current >= total;
  const isEmpty = current <= 0;

  const ratio = total > 0 ? Math.min(current / total, 1) : 0;
  const dashOffset = CIRCUMFERENCE * (1 - ratio);

  const stateClass = isComplete
    ? 'is-complete'
    : isEmpty
      ? 'is-empty'
      : 'is-progress';

  return (
    <div className={`day_record_status ${stateClass}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        {/* 배경 링 */}
        <circle className="track" cx="24" cy="24" r={RADIUS} />

        {/* 진행 게이지 (진행 상태에서만 표시) */}
        {!isComplete && !isEmpty && (
          <circle
            className="progress"
            cx="24"
            cy="24"
            r={RADIUS}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 24 24)"
          />
        )}
      </svg>

      {/* 완료: 체크 아이콘 / 그 외: 카운트 텍스트 */}
      {isComplete ? (
        <span className="check">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clipPath="url(#clip0_15_10)">
              <circle cx="8" cy="8" r="7.5" stroke="white" />
              <path
                d="M12.8682 5.33789L7.0459 11.6895L3.67969 8.88379L4.32031 8.11621L6.95312 10.3105L12.1318 4.66211L12.8682 5.33789Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_15_10">
                <rect width="16" height="16" fill="white" />
              </clipPath>
            </defs>
          </svg>
        </span>
      ) : (
        <span className="count">
          {current}/{total}
        </span>
      )}
    </div>
  );
};

export default DayRecordStatus;

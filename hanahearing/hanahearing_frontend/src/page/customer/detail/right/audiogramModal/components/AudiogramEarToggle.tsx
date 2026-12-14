/** 순음청력 입력 시 우·좌 귀 전환 — 청력학 관례 색상(우=R 빨강, 좌=L 파랑) */
interface AudiogramEarToggleProps {
  activeTab: 'R' | 'L';
  onChange: (tab: 'R' | 'L') => void;
}

export default function AudiogramEarToggle({
  activeTab,
  onChange,
}: AudiogramEarToggleProps) {
  return (
    <div
      className="audiogram_ear_toggle"
      role="group"
      aria-label="입력 귀 선택"
    >
      <button
        type="button"
        className={`audiogram_ear_toggle__btn audiogram_ear_toggle__btn--r${
          activeTab === 'R' ? ' is-active' : ''
        }`}
        onClick={() => onChange('R')}
        aria-pressed={activeTab === 'R'}
      >
        <span className="audiogram_ear_toggle__symbol">R</span>
        <span className="audiogram_ear_toggle__label">Rt (우)</span>
      </button>
      <button
        type="button"
        className={`audiogram_ear_toggle__btn audiogram_ear_toggle__btn--l${
          activeTab === 'L' ? ' is-active' : ''
        }`}
        onClick={() => onChange('L')}
        aria-pressed={activeTab === 'L'}
      >
        <span className="audiogram_ear_toggle__symbol">L</span>
        <span className="audiogram_ear_toggle__label">Lt (좌)</span>
      </button>
    </div>
  );
}

import { useState } from 'react';

/** NR(무반응) 입력 방법 — 편집 화면 하단 접이식 안내 */
export default function AudiogramNrHelp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="audiogram_nr_help">
      <button
        type="button"
        className="audiogram_nr_help__toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span>NR(무반응) 표시 방법</span>
        <span className="audiogram_nr_help__chevron" aria-hidden="true">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>
      {isOpen && (
        <div className="audiogram_nr_help__body">
          <p>
            차트에서 해당 dB 위치를 클릭하거나, 입력란에 숫자 뒤에{' '}
            <strong>x</strong>를 붙입니다. (예: 30x)
          </p>
          <ul>
            <li>기도 NR: Alt + 클릭</li>
            <li>골도 NR: Alt + Shift + 클릭</li>
            <li>같은 위치 재클릭 시 해당 값 삭제</li>
          </ul>
        </div>
      )}
    </div>
  );
}

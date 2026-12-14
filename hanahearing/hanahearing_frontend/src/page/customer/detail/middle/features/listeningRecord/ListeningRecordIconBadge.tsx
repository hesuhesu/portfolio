import './listening-record-icon-badge.css';

/** 청취기록 카드·요약 헤더 아이콘 — 하늘색 배경 + ico_hearing */
export default function ListeningRecordIconBadge() {
  return (
    <div className="listening-record-icon-badge" aria-hidden>
      <img
        className="listening-record-icon-badge__icon"
        src={process.env.PUBLIC_URL + '/assets/icons/ico_hearing.svg'}
        alt=""
      />
      <span className="listening-record-icon-badge__label">청취</span>
    </div>
  );
}

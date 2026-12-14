type ListeningRecordDirectorNoticeProps = {
  /** 하단 회색 안내 문구 표시 여부 */
  showFooterHint?: boolean;
  className?: string;
};

/** 원장님 전달 안내 — 파란 카드 안 캐릭터 + 안내 문구 */
function ListeningRecordDirectorNotice({
  showFooterHint = true,
  className = 'mb-16px',
}: ListeningRecordDirectorNoticeProps) {
  return (
    <article
      className={`shadow_wrap blue listening-record-director-notice ${className}`.trim()}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/images/listening-doctor-mascot.png`}
        alt=""
        aria-hidden="true"
        className="listening-record-info-mascot"
        loading="lazy"
      />
      <b className="listening-record-director-notice__title">
        기록은 담당 원장님에게 전달됩니다
      </b>
      <p className="listening-record-director-notice__body">
        기록이 쌓일수록{' '}
        <b className="t-teal">더 정확한 소리 맞춤</b>에 큰 도움이 됩니다!
      </p>
      {showFooterHint ? (
        <p className="listening-record-director-notice__footer">
          다양한 환경에서 꾸준히 기록해 주세요
        </p>
      ) : null}
    </article>
  );
}

export default ListeningRecordDirectorNotice;

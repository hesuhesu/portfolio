import type { EmaDailyRound } from '@/api/ema';
import { resolveListeningRecordStartCardState } from '@/page/listening-record/utils/emaCalendar';

type ListeningRecordStartCardProps = {
  rounds: EmaDailyRound[];
  isStarting?: boolean;
  onStart: () => void;
  emaCompletePoints?: number;
};

/** 청취 기록 시작 CTA — 정적 그라데이션 카드 */
function ListeningRecordStartCard({
  rounds,
  isStarting = false,
  onStart,
  emaCompletePoints,
}: ListeningRecordStartCardProps) {
  const baseUrl = import.meta.env.BASE_URL;
  const { displayRoundSequence, badge } =
    resolveListeningRecordStartCardState(rounds);
  const isDisabled = isStarting;

  const badgeContent =
    badge === 'recordable' ? (
      <>🎧 현재 진행중인 차수: {displayRoundSequence}차</>
    ) : badge === 'roundCompleted' ? (
      <>🔊 {displayRoundSequence}차 기록 완료!</>
    ) : (
      <>⏸ 지금은 청취기록 시간이 아닙니다</>
    );

  return (
    <button
      type="button"
      className="maincard record_start_card mb-16px"
      onClick={onStart}
      disabled={isDisabled}
      aria-label="청취 기록 시작"
    >
      <div className="record_status_text">{badgeContent}</div>

      <div className="earn_info">
        최소 <b className="plr-4px">{emaCompletePoints ?? '-'} P</b> 적립
      </div>
      <img
        src={`${import.meta.env.BASE_URL}assets/images/hearingrcimg2.svg`}
        alt="청취 기록 시작! 지금 기록하고 포인트를 받아보세요."
        className="recordstart_img w-100"
      />
    </button>
  );
}

export default ListeningRecordStartCard;

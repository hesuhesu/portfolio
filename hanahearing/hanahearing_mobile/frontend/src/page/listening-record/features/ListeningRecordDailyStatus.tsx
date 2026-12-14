import { useMemo, useState } from 'react';
import { format, isSameDay } from 'date-fns';
import { ko } from 'date-fns/locale/ko';
import type { EmaDailyRound } from '@/api/ema';
import ListeningRecordSummaryModal from './ListeningRecordSummaryModal';
import { useGetSurveySummary } from '../hooks/useGetSurveySummary';
import {
  formatEmaRoundFixedWindow,
  formatEmaTime,
  formatVisibleEmaSendTime,
  getEmaRoundBadgeClass,
} from '../utils/emaCalendar';
import { buildSummaryPreviewRows } from '../utils/surveyBranch';

type ListeningRecordDailyStatusProps = {
  selectedDate?: Date;
  emaDate: string;
  rounds: EmaDailyRound[];
  completedCount: number;
  isLoading?: boolean;
};

function RoundCardBody({
  round,
  selectedDate,
  clickable = false,
}: {
  round: EmaDailyRound;
  selectedDate: Date;
  clickable?: boolean;
}) {
  return (
    <>
      <div className="flex_row_between_center">
        <div className="flex_row_center g-10px">
          <span className="f-16px lh-140 t-grey3 fw-500">
            {round.dailySequence}차
          </span>
          <span className="f-16px lh-140 fw-700">
            {formatEmaRoundFixedWindow(round.dailySequence)}
          </span>
          {clickable ? <div className="s_arrow" aria-hidden="true" /> : null}
        </div>
        <div className={getEmaRoundBadgeClass(round.status)}>
          {round.statusName}
        </div>
      </div>
      <div className="flex_row_center_wrap g-10px">
        <div className="dot_text skyblue">
          <span className="fw-500 f-14px lh-140">수신</span>
          <b className="f-14px lh-140">
            {formatVisibleEmaSendTime(round.sendTime, {
              referenceDate: selectedDate,
            })}
          </b>
        </div>
        <div className="dot_text yellow">
          <span className="fw-500 f-14px lh-140">시작</span>
          <b className="f-14px lh-140">{formatEmaTime(round.startAt)}</b>
        </div>
        <div className="dot_text green">
          <span className="fw-500 f-14px lh-140">완료</span>
          <b className="f-14px lh-140">{formatEmaTime(round.endAt)}</b>
        </div>
      </div>
    </>
  );
}

/** 선택일 기록 현황 — EMA calendar/daily, 완료 회차 클릭 시 요약 모달 */
function ListeningRecordDailyStatus({
  selectedDate = new Date(),
  emaDate,
  rounds,
  completedCount,
  isLoading = false,
}: ListeningRecordDailyStatusProps) {
  const [selectedRound, setSelectedRound] = useState<EmaDailyRound | null>(null);

  const isToday = isSameDay(selectedDate, new Date());
  const sectionTitle = isToday
    ? '오늘 기록 현황'
    : `${format(selectedDate, 'M월 d일', { locale: ko })} 기록 현황`;
  const loadingMessage = isToday
    ? '오늘 기록 현황을 불러오는 중...'
    : `${format(selectedDate, 'M월 d일', { locale: ko })} 기록 현황을 불러오는 중...`;

  const {
    data: summary,
    isLoading: isSummaryLoading,
    isError: isSummaryError,
  } = useGetSurveySummary({
    dailySequence: selectedRound?.dailySequence,
    emaDate,
    enabled: selectedRound?.status === 'C',
  });

  const summaryRows = useMemo(
    () => buildSummaryPreviewRows(summary?.answers ?? []),
    [summary?.answers],
  );

  const freeComment = useMemo(() => {
    if (!summary) return null;
    // 오늘 기록 현황 상세에서는 음성 기록을 노출하지 않음(텍스트만)
    const text = summary.comment?.trim() || null;
    if (!text) return null;
    return { text, audioUrl: null };
  }, [summary]);

  if (isLoading) {
    return (
      <section className="shadow_wrap pd-16px mb-16px mt-12px">
        <p className="f-14px lh-140 t-grey t-center">{loadingMessage}</p>
      </section>
    );
  }

  return (
    <>
      <section className="shadow_wrap pd-16px mb-16px mt-12px">
        <div className="flex_row_between_center mb-16px">
          <div className="flex_row_center g-9px">
            <div className="record_icon" aria-hidden="true" />
            <b className="f-18px lh-140">{sectionTitle}</b>
          </div>
          <div className="badge grey">{completedCount}/4</div>
        </div>

        {rounds.length === 0 ? (
          <p className="f-14px lh-140 t-grey t-center">
            아직 표시할 기록 회차가 없습니다.
          </p>
        ) : (
          <div className="flex_col g-14px">
            {rounds.map((round) =>
              round.status === 'C' ? (
                <button
                  key={round.dailySequence}
                  type="button"
                  className="grey_wrap flex_col g-9px pd-16px w-100 border-0 text-start"
                  onClick={() => setSelectedRound(round)}
                  aria-label={`${round.dailySequence}차 기록 요약 보기`}
                >
                  <RoundCardBody
                    round={round}
                    selectedDate={selectedDate}
                    clickable
                  />
                </button>
              ) : (
                <article
                  key={round.dailySequence}
                  className="grey_wrap flex_col g-9px pd-16px"
                >
                  <RoundCardBody round={round} selectedDate={selectedDate} />
                </article>
              ),
            )}
          </div>
        )}
      </section>

      {selectedRound ? (
        <ListeningRecordSummaryModal
          isOpen
          onClose={() => setSelectedRound(null)}
          dailySequence={selectedRound.dailySequence}
          summaryRows={summaryRows}
          freeComment={freeComment}
          sendTime={selectedRound.sendTime}
          startAt={selectedRound.startAt}
          endAt={selectedRound.endAt}
          referenceDate={selectedDate}
          isLoading={isSummaryLoading}
          errorMessage={
            isSummaryError ? '기록 요약을 불러오지 못했습니다.' : null
          }
        />
      ) : null}
    </>
  );
}

export default ListeningRecordDailyStatus;

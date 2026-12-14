import DayRecordStatus from '@/publishing/common/components/progress/DayRecordStatus';
import type { EmaCalendarDay, EmaDailyRound } from '@/api/ema';
import {
  countCompletedRounds,
  getAllDailyRounds,
} from '@/page/listening-record/utils/emaCalendar';
import {
  DAILY_ROUND_COUNT,
  calcMaxDailyEarnPoints,
  formatPointAmount,
} from '../constants/pointPolicy';
import type { GetPointSummaryResponse } from '@/api/point';
import { buildPointWeekDays } from '../utils/pointWeekCalendar';

type PointEarnTabProps = {
  dailyRounds: EmaDailyRound[];
  isDailyLoading: boolean;
  summary: GetPointSummaryResponse | undefined;
  calendarDays: EmaCalendarDay[];
  emaCompletePoints?: number;
  emaCommentPoints?: number;
};

/** 포인트 적립 탭 — 오늘 기록·적립 방법·주간 현황 */
function PointEarnTab({
  dailyRounds,
  isDailyLoading,
  summary,
  calendarDays,
  emaCompletePoints,
  emaCommentPoints,
}: PointEarnTabProps) {
  const rounds = getAllDailyRounds(dailyRounds);
  const completedCount = countCompletedRounds(dailyRounds);
  const weekDays = buildPointWeekDays(calendarDays);
  const milestones = summary?.milestones ?? [];
  const maxDailyEarn =
    emaCompletePoints != null && emaCommentPoints != null
      ? calcMaxDailyEarnPoints(emaCompletePoints, emaCommentPoints)
      : null;

  return (
    <>
      <section className="shadow_wrap pd-16px mb-12px">
        <div className="flex_row_between_center mb-16px">
          <span className="point_title a1">오늘의 기록</span>
          <span className="badge grey">
            {isDailyLoading
              ? '-'
              : `전체 ${completedCount}/${DAILY_ROUND_COUNT}회`}
          </span>
        </div>
        <div className="grid_4_wrap g-10px">
          {rounds.map((round) => {
            const isDone = round.status === 'C';
            return (
              <article
                key={round.dailySequence}
                className={`grey_wrap record_status${isDone ? ' done' : ''}`}
              >
                <div className="record_status_icon" />
                <b className="lh-140">{round.dailySequence}차</b>
                <span className="record_status_text">
                  {isDailyLoading ? '-' : isDone ? '완료' : '미완료'}
                </span>
              </article>
            );
          })}
        </div>
      </section>

      <section className="shadow_wrap pd-16px mb-16px">
        <span className="point_title a2 mb-8px">포인트 적립 방법</span>
        <p className="t-left f-14px lh-140 t-grey mb-12px">
          하루 {DAILY_ROUND_COUNT}회 기록으로 포인트를 모을 수 있어요.
          {maxDailyEarn != null && (
            <>
              <br />
              (최대 {formatPointAmount(maxDailyEarn)}원/일)
            </>
          )}
        </p>

        <div className="flex_col g-10px">
          <article className="flex_row_between_center line_wrap pd-16px blue">
            <div className="flex_col g-6px">
              <b className="lh-140 word_wrap">📝 전체 기록 1회 (10문항)</b>
              <p className="f-14px lh-140 t-grey word_wrap">
                착용 후 모든 질문 응답 시 · 하루 {DAILY_ROUND_COUNT}회
              </p>
            </div>
            <b className="lh-140 nowrap earn_price">
              +{formatPointAmount(emaCompletePoints ?? 0)}원
            </b>
          </article>
          <article className="flex_row_between_center line_wrap pd-16px pink">
            <div className="flex_col g-6px">
              <b className="lh-140 word_wrap">🎤 자유기술 기록</b>
              <p className="f-14px lh-140 t-grey word_wrap">
                음성·텍스트 자유기술 완료 시 (차수당)
              </p>
            </div>
            <b className="lh-140 nowrap earn_price">
              +{formatPointAmount(emaCommentPoints ?? 0)}원
            </b>
          </article>
        </div>
      </section>

      {milestones.length > 0 ? (
        <section className="shadow_wrap pd-16px mb-16px">
          <span className="point_title a3 mb-8px">누적 기록 보너스</span>
          <p className="t-left f-14px lh-140 t-grey mb-12px">
            기록 횟수가 쌓일수록 더 큰 보너스!
          </p>

          <div className="flex_col g-10px">
            {milestones.map((milestone, index) => (
              <article
                key={milestone.targetRounds}
                className={`flex_row_between_center line_wrap pd-16px ${index === 0 ? 'yellow' : 'blue'}`}
              >
                <div className="flex_col g-6px">
                  <b className="flex_row_center_wrap g-9px lh-140 word_wrap">
                    {milestone.targetRounds === 100 ? '🏆️' : '💎'}{' '}
                    {milestone.targetRounds}회 기록{' '}
                    {milestone.remainingRounds > 0 ? (
                      <span className="badge fw-700 yellow">
                        {milestone.remainingRounds}회 남음
                      </span>
                    ) : (
                      <span className="badge fw-700 green">달성</span>
                    )}
                  </b>
                  <p className="f-14px lh-140 t-grey word_wrap">
                    누적 {milestone.targetRounds}회 기록 달성 시
                  </p>
                </div>
                <b className="lh-140 nowrap earn_price">
                  +{formatPointAmount(milestone.bonusPoints)}P
                </b>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="shadow_wrap pd-16px">
        <div className="flex_row_between_center flex_wrap mb-16px">
          <span className="point_title a4">이번 주 기록 현황</span>
          <span className="f-14px lh-140 t-grey3">하루 4차 설문 기준</span>
        </div>

        <div className="grid_7_wrap g-8px mb-16px">
          {weekDays.map((day) => (
            <article key={day.date} className="day_item_wrap">
              <span className="fw-700 f-12px t-center t-28">
                {day.weekdayLabel}
              </span>
              <DayRecordStatus
                current={day.completedRounds}
                total={day.totalRounds}
              />
            </article>
          ))}
        </div>

        <div className="flex_center_center g-20px">
          <span className="day_status_info complete">완료</span>
          <span className="day_status_info ing">부분 기록</span>
          <span className="day_status_info empty">미기록</span>
        </div>
      </section>
    </>
  );
}

export default PointEarnTab;

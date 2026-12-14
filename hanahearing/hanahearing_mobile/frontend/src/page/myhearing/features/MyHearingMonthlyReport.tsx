/**
 * @file 내 청력 월간 리포트 탭
 * @description 청취기록(EMA) 월간 집계 API → 리포트 UI
 */
import React, { Fragment } from 'react';
import CircularGaugeV2 from './CircularGaugeV2';
import MiniProgress from './MiniProgress';
import { HearingLevelCards } from './HearingMetricsBlocks';
import type { AudiogramHearingMetrics } from '../utils/audiogramHearingMetrics';
import type { MonthlyReportResponse } from '../interface/monthlyReport';
import type { MonthlyReportDynamicStatSection } from '../interface/monthlyReport';
import {
  formatMonthlyCount,
  formatMonthlyScore,
  formatYearMonthLabel,
  resolveBadgeColorClass,
  resolveCircleNumIcon,
} from '../utils/monthlyReportFormat';
import { formatPercentMetric } from '../utils/audiogramHearingMetrics';

type EmptyHearingLevel = { db: null; label: string };

type MyHearingMonthlyReportProps = {
  report: MonthlyReportResponse | null | undefined;
  dynamicStats: MonthlyReportDynamicStatSection[] | null | undefined;
  yearMonth: string;
  ready: boolean;
  audiogramInspectDate: string;
  isAudiogramLoading: boolean;
  isAudiogramFetched: boolean;
  isAudiogramReady: boolean;
  hearingMetrics: AudiogramHearingMetrics | null;
  emptyHearingLevel: EmptyHearingLevel;
};

const BADGE_DESCRIPTION_LINES = (description: string) =>
  description.split('\n');

const STAT_BAR_COLORS = ['#62D896', '#6D8DE4', '#E46D6D'] as const;
const STAT_TITLE_CLASSES = ['b2', 'b3', 'b5'] as const;

function resolveStatBarColor(priority: number): string {
  return STAT_BAR_COLORS[Math.min(priority - 1, STAT_BAR_COLORS.length - 1)];
}

function resolveStatTitleClass(priority: number): string {
  return (
    STAT_TITLE_CLASSES[Math.min(priority - 1, STAT_TITLE_CLASSES.length - 1)] ??
    'b5'
  );
}

/** 청취기록 월간 리포트 섹션 */
export function MyHearingMonthlyReport({
  report,
  dynamicStats,
  yearMonth,
  ready,
  audiogramInspectDate,
  isAudiogramLoading,
  isAudiogramFetched,
  isAudiogramReady,
  hearingMetrics,
  emptyHearingLevel,
}: MyHearingMonthlyReportProps) {
  const adaptation = report?.adaptationSummary;
  const speech = report?.speechUnderstanding;
  const generalPercent =
    speech?.general?.recordCount && speech.general.recordCount > 0
      ? speech.general.percent
      : null;
  const noisyPercent =
    speech?.noisy?.recordCount && speech.noisy.recordCount > 0
      ? speech.noisy.percent
      : null;
  const achievedBadgeCount =
    report?.badges.filter((badge) => badge.achieved).length ?? 0;
  const totalBadgeCount = report?.badges.length ?? 0;
  const yearMonthLabel = formatYearMonthLabel(report?.yearMonth ?? yearMonth);

  // dynamicStats가 있으면 사용, 없으면 기존 report 데이터 사용
  const useDynamic = !!dynamicStats && dynamicStats.length > 0;

  return (
    <div className="flex_col w-100 g-12px">
      {report?.bestAchievement && (
        <article className="radius16_wrap orange flex_row_between_center ptb-20px plr-24px">
          <div className="flex_row_center g-14px">
            <img
              alt="트로피 아이콘"
              src={`${import.meta.env.BASE_URL}assets/icons/ico_trophy.svg`}
              aria-hidden="true"
            />
            <div className="flex_col g-4px">
              <b className="f-14px lh-140 t-orange3">
                {report.bestAchievement.label}
              </b>
              <p className="fw-700 f-16px lh-140 t-brown">
                {report.bestAchievement.valueText}
              </p>
            </div>
          </div>
          <img
            alt="상승 그래프 아이콘"
            src={`${import.meta.env.BASE_URL}assets/icons/ico_graphUp.svg`}
          />
        </article>
      )}

      <section className="shadow_wrap pd-16px">
        <span className="hearing_title b1 mb-16px">
          보청기 적응 종합
          <span className="f-14px fw-500 t-grey ml-8px">
            ({yearMonthLabel})
          </span>
        </span>
        <div className="flex_center_center g-25px mb-16px">
          <CircularGaugeV2
            percent={ready ? (adaptation?.wearingRatePercent ?? 0) : 0}
            label="착용률"
            color="#00577D"
            trackColor="#9AA3AF"
          />
          <div className="flex_col">
            <article className="flex_col">
              <span className="fw-500 f-13px lh-140 t-grey">만족도</span>
              <span className="f-18px lh-140">
                <b className="f-24px">
                  {formatMonthlyScore(adaptation?.satisfactionAvg, ready)}
                </b>
                {ready && adaptation?.satisfactionAvg != null ? '/5' : ''}
              </span>
            </article>
            <article className="flex_col">
              <span className="fw-500 f-13px lh-140 t-grey">이해도</span>
              <span className="f-18px lh-140">
                <b className="f-24px">
                  {formatMonthlyScore(adaptation?.understandingAvg, ready)}
                </b>
                {ready && adaptation?.understandingAvg != null ? '/5' : ''}
              </span>
            </article>
            <article className="flex_col">
              <span className="fw-500 f-13px lh-140 t-grey">청취 노력</span>
              <span className="f-18px lh-140">
                <b className="f-24px">
                  {formatMonthlyScore(adaptation?.effortAvg, ready)}
                </b>
                {ready && adaptation?.effortAvg != null ? '/5' : ''}
              </span>
            </article>
          </div>
        </div>
        <span className="lh-140 m-auto t-center d-block">
          총 <b>{formatMonthlyCount(adaptation?.totalRecords, ready)}</b> 기록
          중{' '}
          <b className="point">
            {formatMonthlyCount(adaptation?.wearingRecords, ready)}
          </b>{' '}
          착용
        </span>
      </section>

      <section className="shadow_wrap ptb-16px plr-0px">
        <div className="flex_row_between_center mb-16px plr-16px">
          <span className="hearing_title a1">청력 검사</span>
          <span className="f-14px lh-140 t-grey">
            {isAudiogramLoading && !isAudiogramFetched
              ? '-'
              : audiogramInspectDate}
          </span>
        </div>
        <div className="grid_2_wrap g-12px mb-16px plr-16px">
          <HearingLevelCards
            left={hearingMetrics?.srtByEar.left ?? emptyHearingLevel}
            right={hearingMetrics?.srtByEar.right ?? emptyHearingLevel}
            ready={isAudiogramReady}
          />
        </div>
        <article className="flex_col_center g-12px">
          <b className="f-14px lh-140">말소리 이해 능력 ({yearMonthLabel})</b>
          <div className="grid_2_wrap">
            <div className="flex_col_center g-4px br-right">
              <span className="f-14px lh-140 t-grey">일반 환경</span>
              <b className="f-20px lh-140">
                {formatPercentMetric(generalPercent, ready)}
                {ready && generalPercent != null ? '%' : ''}
              </b>
            </div>
            <div className="flex_col_center g-4px">
              <span className="f-14px lh-140 t-grey">소음 환경</span>
              <b className="f-20px lh-140 t-green2">
                {formatPercentMetric(noisyPercent, ready)}
                {ready && noisyPercent != null ? '%' : ''}
              </b>
            </div>
          </div>
        </article>
      </section>

      {/* ── 동적 통계 섹션 (config-driven) ── */}
      {useDynamic &&
        dynamicStats!.map((section, sectionIndex) => (
          <Fragment key={`dyn-stat-${section.statConfigId}`}>
            <section className="shadow_wrap pd-16px">
              <span
                className={`hearing_title ${resolveStatTitleClass(section.priority)} mb-19px`}
              >
                {section.statName}
              </span>
              <div className="flex_col w-100 g-12px">
                {ready && section.items.length === 0 && (
                  <p className="f-14px lh-140 t-grey t-center">
                    이번 달 기록이 없습니다.
                  </p>
                )}
                {section.items.map((item, itemIndex) => {
                  const isCount = section.statType === 'COUNT';
                  const barColor = resolveStatBarColor(section.priority);
                  return (
                    <div
                      key={item.label}
                      className={isCount ? 'flex_row_center w-100 g-12px' : ''}
                    >
                      {isCount && (
                        <img
                          alt={`TOP ${itemIndex + 1}`}
                          src={`${import.meta.env.BASE_URL}assets/icons/${resolveCircleNumIcon(itemIndex)}`}
                        />
                      )}
                      <MiniProgress
                        title={item.label}
                        count={
                          isCount ? (
                            `${formatMonthlyCount(item.count, ready)}회`
                          ) : (
                            <>
                              <span className="fw-600 lh-140 f-16px">
                                {formatMonthlyScore(item.score, ready)}/5
                              </span>
                              <span className="minw-40px progress_count">
                                ({formatMonthlyCount(item.count, ready)}회)
                              </span>
                            </>
                          )
                        }
                        width={`${item.barPercent}%`}
                        barColor={barColor}
                      />
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 시간대별 착용 패턴 — 2번째 섹션 뒤 삽입 */}
            {sectionIndex === 1 && (
              <section className="shadow_wrap pd-16px">
                <span className="hearing_title b4 mb-16px">
                  시간대별 착용 패턴
                </span>
                <div className="grid_4_wrap g-10px">
                  {report?.timeSlotWear.map((slot) => (
                    <article key={slot.dailySequence} className="bar-item">
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{ height: `${slot.barPercent}%` }}
                        />
                      </div>
                      <div className="bar-label">{slot.label}</div>
                      <div className="bar-value">
                        {formatMonthlyCount(slot.wearingCount, ready)}회
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </Fragment>
        ))}

      {/* ── 기존 통계 섹션 (dynamicStats 없을 때 fallback) ── */}
      {!useDynamic && (
        <>
          <section className="shadow_wrap pd-16px">
            <span className="hearing_title b2 mb-19px">환경별 만족도</span>
            <div className="flex_col w-100 g-12px">
              {ready && (report?.environmentSatisfaction.length ?? 0) === 0 && (
                <p className="f-14px lh-140 t-grey t-center">
                  이번 달 기록이 없습니다.
                </p>
              )}
              {report?.environmentSatisfaction.map((item) => (
                <MiniProgress
                  key={item.label}
                  title={item.label}
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">
                        {formatMonthlyScore(item.score, ready)}/5
                      </span>
                      <span className="minw-40px progress_count">
                        ({formatMonthlyCount(item.count, ready)}회)
                      </span>
                    </>
                  }
                  width={`${item.barPercent}%`}
                  barColor="#62D896"
                />
              ))}
            </div>
          </section>

          <section className="shadow_wrap pd-16px">
            <span className="hearing_title b3 mb-19px">
              활동별 말소리 이해도
            </span>
            <div className="flex_col w-100 g-12px">
              {ready && (report?.activityUnderstanding.length ?? 0) === 0 && (
                <p className="f-14px lh-140 t-grey t-center">
                  이번 달 기록이 없습니다.
                </p>
              )}
              {report?.activityUnderstanding.map((item) => (
                <MiniProgress
                  key={item.label}
                  title={item.label}
                  count={
                    <>
                      <span className="fw-600 lh-140 f-16px">
                        {formatMonthlyScore(item.score, ready)}/5
                      </span>
                      <span className="minw-40px progress_count">
                        ({formatMonthlyCount(item.count, ready)}회)
                      </span>
                    </>
                  }
                  width={`${item.barPercent}%`}
                  barColor="#6D8DE4"
                />
              ))}
            </div>
          </section>

          <section className="shadow_wrap pd-16px">
            <span className="hearing_title b4 mb-16px">시간대별 착용 패턴</span>
            <div className="grid_4_wrap g-10px">
              {report?.timeSlotWear.map((slot) => (
                <article key={slot.dailySequence} className="bar-item">
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ height: `${slot.barPercent}%` }}
                    />
                  </div>
                  <div className="bar-label">{slot.label}</div>
                  <div className="bar-value">
                    {formatMonthlyCount(slot.wearingCount, ready)}회
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="shadow_wrap pd-16px">
            <span className="hearing_title b5 mb-19px">불편 증상 TOP</span>
            <div className="flex_col w-100 g-12px">
              {ready && (report?.discomfortTop.length ?? 0) === 0 && (
                <p className="f-14px lh-140 t-grey t-center">
                  보고된 불편 증상이 없습니다.
                </p>
              )}
              {report?.discomfortTop.map((item, index) => (
                <div key={item.label} className="flex_row_center w-100 g-12px">
                  <img
                    alt={`TOP ${index + 1}`}
                    src={`${import.meta.env.BASE_URL}assets/icons/${resolveCircleNumIcon(index)}`}
                  />
                  <MiniProgress
                    title={item.label}
                    count={`${formatMonthlyCount(item.count, ready)}회`}
                    width={`${item.barPercent}%`}
                    barColor="#E46D6D"
                  />
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="shadow_wrap pd-16px">
        <div className="flex_row_between_center mb-16px">
          <span className="hearing_title b6">{yearMonthLabel} 달성 뱃지</span>
          <div className="badge grey">
            {ready ? `${achievedBadgeCount}/${totalBadgeCount}` : '-'}
          </div>
        </div>
        <div className="grid_2_wrap g-12px">
          {report?.badges.map((badge) => (
            <article
              key={badge.code}
              className={`badge_card ${resolveBadgeColorClass(badge.code)}${badge.achieved ? ' active' : ''}`}
            >
              <div className="badge_icon" aria-hidden="true" />
              <b className="lh-140">{badge.title}</b>
              <p className="f-14px lh-140 t-grey">
                {BADGE_DESCRIPTION_LINES(badge.description).map(
                  (line, index) => (
                    <span key={`${badge.code}-${index}`}>
                      {line}
                      {index <
                        BADGE_DESCRIPTION_LINES(badge.description).length -
                          1 && <br />}
                    </span>
                  ),
                )}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="line_wrap gradient_purple pd-16px">
        <div className="flex_row_center g-14px mb-12px">
          <img
            alt=""
            src={`${import.meta.env.BASE_URL}assets/icons/ico_summation.svg`}
            aria-hidden="true"
          />
          <span className="fw-700 f-18px lh-140">분석 결과</span>
        </div>
        <div className="flex_col w-100 g-14px">
          {(report?.insights ?? []).map((insight, index) => (
            <p key={index} className="lh-140 preline">
              {insight}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MyHearingMonthlyReport;

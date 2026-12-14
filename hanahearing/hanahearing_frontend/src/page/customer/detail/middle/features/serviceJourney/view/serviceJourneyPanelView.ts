import dayjs from 'dayjs';
import { isKaphabFormAChecklistHiddenOnStep2 } from '../../../../../../../api/customer/kAphabFormA';
import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';

// GET 응답만으로 타임라인·아코디언 표시용 순수 함수(API 호출 없음)

const STEP_NO_WEARING = 8;
const STEP_NO_WEARING_FIT = 10;
const STEP_NO_REAL_EAR_MEASUREMENT = 11;
const STEP_NO_LONG_TERM_CARE = 12;
/** 착용 완료 기준 스텝10(착용검사) 표시 fallback — 백엔드 시드와 동일 +2개월 */
const MONTHS_AFTER_WEARING_FOR_WEARING_FIT = 2;
/** 착용 완료 기준 스텝11(실이측정) 표시 fallback — 백엔드 시드와 동일 +3개월 */
const MONTHS_AFTER_WEARING_FOR_REAL_EAR_MEASUREMENT = 3;
/** 착용 완료 기준 스텝12(정기관리) 표시 fallback — 백엔드 시드와 동일 +6개월 */
const MONTHS_AFTER_WEARING_FOR_LONG_TERM_CARE = 6;

/** scheduledDate 없을 때 스텝10 타임라인 라벨 — 착용(스텝8) 완료 +2개월, 불가면 null */
export function getStep10ScheduledDisplayFallback(
  journey: ServiceJourneyRes | null | undefined,
): string | null {
  if (!journey?.steps?.length) {
    return null;
  }
  const wearing = journey.steps.find((s) => s.stepNo === STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_WEARING_FIT, 'month')
    .format('M.D');
}

/** scheduledDate 없을 때 스텝11 타임라인 라벨 — 착용(스텝8) 완료 +3개월, 불가면 null */
export function getStep11ScheduledDisplayFallback(
  journey: ServiceJourneyRes | null | undefined,
): string | null {
  if (!journey?.steps?.length) {
    return null;
  }
  const wearing = journey.steps.find((s) => s.stepNo === STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_REAL_EAR_MEASUREMENT, 'month')
    .format('M.D');
}

/** scheduledDate 없을 때 스텝12 타임라인 라벨 — 착용(스텝8) 완료 +6개월, 불가면 null */
export function getStep12ScheduledDisplayFallback(
  journey: ServiceJourneyRes | null | undefined,
): string | null {
  if (!journey?.steps?.length) {
    return null;
  }
  const wearing = journey.steps.find((s) => s.stepNo === STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_LONG_TERM_CARE, 'month')
    .format('M.D');
}

/** 여정 헤더 completedAt 기준 — 전 스텝 완료 UI로 통일 */
export function isJourneyComplete(
  journey: ServiceJourneyRes | null | undefined,
): boolean {
  return (
    journey?.completedAt != null &&
    String(journey.completedAt).trim() !== '' &&
    dayjs(journey.completedAt).isValid()
  );
}

export function getStepStateClass(
  stepNo: number,
  journey: ServiceJourneyRes | null | undefined,
): '' | 'step-done' | 'step-progress' {
  if (!journey) {
    return '';
  }
  if (isJourneyComplete(journey)) {
    return 'step-done';
  }
  const cur = journey.currentStepNo ?? 1;
  if (stepNo < cur) {
    return 'step-done';
  }
  if (stepNo === cur) {
    return 'step-progress';
  }
  return '';
}

export function formatStepDateLabel(
  stepNo: number,
  journey: ServiceJourneyRes | null | undefined,
): string {
  const row = journey?.steps?.find((s) => s.stepNo === stepNo);
  const cur = journey?.currentStepNo ?? 1;

  if (journey && isJourneyComplete(journey)) {
    if (row?.completedAt && dayjs(row.completedAt).isValid()) {
      return dayjs(row.completedAt).format('M.D');
    }
    if (
      stepNo === 12 &&
      journey.completedAt &&
      dayjs(journey.completedAt).isValid()
    ) {
      return dayjs(journey.completedAt).format('M.D');
    }
    return '완료';
  }

  // 스텝 1~7: 예정일 없음 — 완료 스텝은 완료일, 그 외 진행/미정
  if (stepNo <= 7) {
    if (stepNo < cur && row?.completedAt && dayjs(row.completedAt).isValid()) {
      return dayjs(row.completedAt).format('M.D');
    }
    if (stepNo === cur) {
      return '진행중';
    }
    return '미정';
  }
  if (row?.scheduledDate && dayjs(row.scheduledDate).isValid()) {
    return dayjs(row.scheduledDate).format('M.D');
  }
  // 스텝8(착용)은 예정일 시드가 없으므로 예정일 다음으로 완료일 표시
  if (
    stepNo === STEP_NO_WEARING &&
    row?.completedAt &&
    dayjs(row.completedAt).isValid()
  ) {
    return dayjs(row.completedAt).format('M.D');
  }
  if (stepNo === STEP_NO_WEARING_FIT) {
    const fallback = getStep10ScheduledDisplayFallback(journey);
    if (fallback !== null) {
      return fallback;
    }
  }
  if (stepNo === STEP_NO_REAL_EAR_MEASUREMENT) {
    const fallback = getStep11ScheduledDisplayFallback(journey);
    if (fallback !== null) {
      return fallback;
    }
  }
  if (stepNo === STEP_NO_LONG_TERM_CARE) {
    const fallback = getStep12ScheduledDisplayFallback(journey);
    if (fallback !== null) {
      return fallback;
    }
  }
  if (stepNo === cur) {
    return '진행중';
  }
  return '미정';
}

// 12스텝 전체 체크리스트 점수 합(템플릿 points, GET items 기준 — 별도 API 필드 없음)
export function computeJourneyChecklistScore(
  journey: ServiceJourneyRes | null | undefined,
): { earned: number; total: number } {
  if (!journey?.steps?.length) {
    return { earned: 0, total: 0 };
  }
  let earned = 0;
  let total = 0;
  for (const st of journey.steps) {
    for (const it of st.items ?? []) {
      if (isKaphabFormAChecklistHiddenOnStep2(st.stepNo, it.itemLabel)) {
        continue;
      }
      const p = Number(it.points) || 0;
      total += p;
      if (it.isChecked) {
        earned += p;
      }
    }
  }
  return { earned, total };
}

// 체크리스트 점수 기준 전체 진행률 — 헤더 earned/total(예: 14/152)과 동일 산식
export function computeJourneyChecklistProgress(
  journey: ServiceJourneyRes | null | undefined,
): { ratio: number; percentText: number } {
  if (isJourneyComplete(journey)) {
    return { ratio: 1, percentText: 100 };
  }
  const { earned, total } = computeJourneyChecklistScore(journey);
  if (total <= 0) {
    return { ratio: 0, percentText: 0 };
  }
  const ratio = earned / total;
  return { ratio, percentText: Math.floor(ratio * 100) };
}

// 아코디언 단일 날짜: 완료일 있으면 완료일만, 없으면 시작일만(퍼블 step_date 1개)
export function accordionStepDateText(
  startedAt: string | null | undefined,
  completedAt: string | null | undefined,
): string {
  if (completedAt && dayjs(completedAt).isValid()) {
    return dayjs(completedAt).format('YYYY.MM.DD');
  }
  if (startedAt && dayjs(startedAt).isValid()) {
    return dayjs(startedAt).format('YYYY.MM.DD');
  }
  return '—';
}

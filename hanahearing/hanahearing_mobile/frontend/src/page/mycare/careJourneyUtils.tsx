import dayjs from 'dayjs';
import type { GetCareJourneyResponse } from '@/api/mycare';
import {
  formatStepDisplayTitle,
  JOURNEY_STEP_CONTENTS,
  JOURNEY_STEP_META,
  JOURNEY_STEP_SUBTITLES,
  SERVICE_JOURNEY_SECTION_ORDER,
  TOTAL_JOURNEY_STEPS,
  type JourneyStepMeta,
} from './model/journeyStepMeta';
import type { CareJourneyStep, StepStatus } from './myCareJourneyContent';

const STEP_NO_WEARING = 8;
const STEP_NO_WEARING_FIT = 10;
const STEP_NO_REAL_EAR_MEASUREMENT = 11;
const STEP_NO_LONG_TERM_CARE = 12;
const MONTHS_AFTER_WEARING_FOR_WEARING_FIT = 2;
const MONTHS_AFTER_WEARING_FOR_REAL_EAR_MEASUREMENT = 3;
const MONTHS_AFTER_WEARING_FOR_LONG_TERM_CARE = 6;

const SECTION_LAST_STEP: Record<
  (typeof SERVICE_JOURNEY_SECTION_ORDER)[number],
  number
> = {
  '사전 단계': 2,
  검사: 4,
  '상담·피팅': 7,
  사후관리: 12,
};

export function isJourneyComplete(
  journey: GetCareJourneyResponse | null | undefined,
): boolean {
  return (
    journey?.completedAt != null &&
    String(journey.completedAt).trim() !== '' &&
    dayjs(journey.completedAt).isValid()
  );
}

function getStepRow(journey: GetCareJourneyResponse, stepNo: number) {
  return journey.steps?.find((s) => s.stepNo === stepNo);
}

function getStep10ScheduledDisplayFallback(
  journey: GetCareJourneyResponse,
): string | null {
  const wearing = getStepRow(journey, STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_WEARING_FIT, 'month')
    .format('M.D');
}

function getStep11ScheduledDisplayFallback(
  journey: GetCareJourneyResponse,
): string | null {
  const wearing = getStepRow(journey, STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_REAL_EAR_MEASUREMENT, 'month')
    .format('M.D');
}

function getStep12ScheduledDisplayFallback(
  journey: GetCareJourneyResponse,
): string | null {
  const wearing = getStepRow(journey, STEP_NO_WEARING);
  if (!wearing?.completedAt || !dayjs(wearing.completedAt).isValid()) {
    return null;
  }
  return dayjs(wearing.completedAt)
    .add(MONTHS_AFTER_WEARING_FOR_LONG_TERM_CARE, 'month')
    .format('M.D');
}

/** 스텝 카드 날짜 — 완료일 우선, 없으면 시작일. 없으면 빈 문자열 */
export function formatStepCardDate(
  startedAt: string | null | undefined,
  completedAt: string | null | undefined,
): string {
  if (completedAt && dayjs(completedAt).isValid()) {
    return dayjs(completedAt).format('YYYY.MM.DD');
  }
  if (startedAt && dayjs(startedAt).isValid()) {
    return dayjs(startedAt).format('YYYY.MM.DD');
  }
  return '';
}

export function resolveStepStatus(
  stepNo: number,
  journey: GetCareJourneyResponse,
): StepStatus {
  if (isJourneyComplete(journey)) {
    return 'done';
  }
  const cur = journey.currentStepNo ?? 1;
  if (stepNo < cur) {
    return 'done';
  }
  if (stepNo === cur) {
    return 'active';
  }
  return 'pending';
}

export function buildCareJourneyStep(
  meta: JourneyStepMeta,
  journey: GetCareJourneyResponse,
): CareJourneyStep {
  const apiStep = getStepRow(journey, meta.stepNo);
  const status = resolveStepStatus(meta.stepNo, journey);

  return {
    id: meta.stepNo,
    stepLabel: `STEP ${meta.stepNo}`,
    date: apiStep
      ? formatStepCardDate(apiStep.startedAt, apiStep.completedAt)
      : '',
    status,
    title: formatStepDisplayTitle(meta.stepNo, meta.title),
    subtitle: JOURNEY_STEP_SUBTITLES[meta.stepNo] ?? '',
    detail: JOURNEY_STEP_CONTENTS[meta.stepNo],
    icon: (
      <img
        alt=""
        src={`${import.meta.env.BASE_URL}assets/icons/step${meta.stepNo}.svg`}
      />
    ),
  };
}

export function buildEmptyJourneySteps() {
  return SERVICE_JOURNEY_SECTION_ORDER.map((sectionTitle) => ({
    sectionTitle,
    steps: JOURNEY_STEP_META.filter((m) => m.sectionTitle === sectionTitle).map(
      (meta) => ({
        id: meta.stepNo,
        stepLabel: `STEP ${meta.stepNo}`,
        date: '',
        status: (meta.stepNo === 1 ? 'active' : 'pending') as StepStatus,
        title: formatStepDisplayTitle(meta.stepNo, meta.title),
        subtitle: JOURNEY_STEP_SUBTITLES[meta.stepNo] ?? '',
        detail: JOURNEY_STEP_CONTENTS[meta.stepNo],
        icon: (
          <img
            alt=""
            src={`${import.meta.env.BASE_URL}assets/icons/step${meta.stepNo}.svg`}
          />
        ),
      }),
    ),
  }));
}

export function groupStepsBySection(journey: GetCareJourneyResponse) {
  return SERVICE_JOURNEY_SECTION_ORDER.map((sectionTitle) => ({
    sectionTitle,
    steps: JOURNEY_STEP_META.filter((m) => m.sectionTitle === sectionTitle).map(
      (meta) => buildCareJourneyStep(meta, journey),
    ),
  }));
}

export function computeJourneyProgress(journey: GetCareJourneyResponse | null) {
  if (!journey) {
    return {
      completedCount: 0,
      total: TOTAL_JOURNEY_STEPS,
      progressPercent: 0,
      statusLabel: '진행전' as const,
      statusClass: '' as const,
    };
  }

  const complete = isJourneyComplete(journey);
  const currentStepNo = journey.currentStepNo ?? 1;
  const completedCount = complete
    ? TOTAL_JOURNEY_STEPS
    : Math.max(currentStepNo - 1, 0);
  const progressPercent = complete
    ? 100
    : Math.floor((completedCount / TOTAL_JOURNEY_STEPS) * 100);

  let statusLabel: '진행전' | '진행중' | '완료' = '진행전';
  let statusClass: '' | 'active' | 'done' = '';
  if (complete) {
    statusLabel = '완료';
    statusClass = 'done';
  } else if (currentStepNo > 1) {
    statusLabel = '진행중';
    statusClass = 'active';
  }

  return {
    completedCount,
    total: TOTAL_JOURNEY_STEPS,
    progressPercent,
    statusLabel,
    statusClass,
  };
}

/** 로드맵 4구역 아이콘 done 여부 */
export function isRoadmapSectionDone(
  sectionIndex: number,
  journey: GetCareJourneyResponse | null,
): boolean {
  if (!journey) {
    return false;
  }
  if (isJourneyComplete(journey)) {
    return true;
  }
  const sectionTitle = SERVICE_JOURNEY_SECTION_ORDER[sectionIndex];
  const lastStep = SECTION_LAST_STEP[sectionTitle];
  return (journey.currentStepNo ?? 1) > lastStep;
}

/** 로드맵 12칸 진행 상태 */
export function resolveRoadmapItemClass(
  stepNo: number,
  journey: GetCareJourneyResponse | null,
): '' | 'done' | 'active' {
  if (!journey) {
    return '';
  }
  if (isJourneyComplete(journey)) {
    return 'done';
  }
  const cur = journey.currentStepNo ?? 1;
  if (stepNo < cur) {
    return 'done';
  }
  if (stepNo === cur) {
    return 'active';
  }
  return '';
}

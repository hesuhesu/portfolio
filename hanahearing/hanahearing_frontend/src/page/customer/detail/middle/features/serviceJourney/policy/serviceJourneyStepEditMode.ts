import dayjs from 'dayjs';
import type {
  ServiceJourneyStepEditMode,
  ServiceJourneyStepRes,
} from '../../../hooks/serviceJourney/useGetServiceJourney';

export const JOURNEY_STEP_EDIT_WINDOW_DAYS = 7;

/**
 * BE editMode 우선. 없으면 completedAt·currentStepNo로 FE 보정
 * (마이그레이션 전·구 API 대비).
 */
export function resolveStepEditMode(args: {
  step: ServiceJourneyStepRes | null | undefined;
  stepNo: number | null | undefined;
  currentStepNo: number;
  journeyComplete: boolean;
}): ServiceJourneyStepEditMode {
  const fromApi = args.step?.editMode;
  if (
    fromApi === 'CURRENT' ||
    fromApi === 'WITHIN_WINDOW' ||
    fromApi === 'HQ_UNLOCKED' ||
    fromApi === 'LOCKED_NEED_ROLLBACK' ||
    fromApi === 'LOCKED'
  ) {
    return fromApi;
  }

  const stepNo = args.stepNo ?? 0;
  if (args.step?.hqEditUnlockedAt) {
    return 'HQ_UNLOCKED';
  }
  if (!args.journeyComplete && stepNo === args.currentStepNo) {
    return 'CURRENT';
  }
  if (stepNo > args.currentStepNo && !args.journeyComplete) {
    return 'LOCKED';
  }

  const completedAt = args.step?.completedAt;
  if (completedAt && dayjs(completedAt).isValid()) {
    const expires = dayjs(completedAt).add(
      JOURNEY_STEP_EDIT_WINDOW_DAYS,
      'day',
    );
    if (!dayjs().isAfter(expires)) {
      return 'WITHIN_WINDOW';
    }
    return 'LOCKED_NEED_ROLLBACK';
  }

  if (args.journeyComplete) {
    return 'LOCKED_NEED_ROLLBACK';
  }
  return 'LOCKED';
}

export function editModeStatusLabel(mode: ServiceJourneyStepEditMode): string {
  switch (mode) {
    case 'CURRENT':
      return '진행중';
    case 'WITHIN_WINDOW':
      return '7일 이내 수정 가능';
    case 'HQ_UNLOCKED':
      return '본부 승인 · 재수정';
    case 'LOCKED_NEED_ROLLBACK':
      return '수정기간 만료 · 롤백 요청';
    default:
      return '';
  }
}

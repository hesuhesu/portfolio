import { atom } from 'jotai';

/** 착용 스텝 — 여정 재시작(초기화) 후 패널이 열어둘 번호 */
export const JOURNEY_RESTART_SELECT_STEP_NO = 8;

/**
 * 재시작 mutation 성공 시 패널이 선택할 스텝.
 * payload.fromStepNo가 없으면 착용(8)으로 본다.
 */
export function resolveJourneyRestartSelectStepNo(
  payload?: { fromStepNo?: number } | null,
): number {
  return payload?.fromStepNo ?? JOURNEY_RESTART_SELECT_STEP_NO;
}

/**
 * 여정 재시작 성공 후 아코디언/타임라인 선택 요청.
 * 로컬 activeStep는 currentStepNo와 따로 유지되므로, 성공 시 이 신호로 8을 연다.
 * 본부 롤백 흐름에서는 쓰지 않는다.
 */
export type ServiceJourneySelectStepRequest = {
  customerId: number;
  stepNo: number;
};

export const serviceJourneySelectStepRequestAtom =
  atom<ServiceJourneySelectStepRequest | null>(null);

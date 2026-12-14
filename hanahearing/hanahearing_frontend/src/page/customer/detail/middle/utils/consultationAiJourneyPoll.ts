import type { QueryClient } from '@tanstack/react-query';
import {
  CONSULTATION_AI_POLL_INTERVAL_MS,
  CONSULTATION_AI_POLL_MAX_MS,
} from '../../../../../common/constants/consultationAiPollConstants';
import { getCustomerServiceJourneyApi } from '../../../../../api/customer/serviceJourney';
import type { ServiceJourneyGetRes } from '../hooks/serviceJourney/useGetServiceJourney';

/** 폴링 세대 — stop/새 저장 시 올려서 이전 setInterval 콜백을 무시한다 */
let pollGeneration = 0;
let intervalId: ReturnType<typeof setInterval> | null = null;
let timeoutId: ReturnType<typeof setTimeout> | null = null;
let inFlight = false;

type EvaluableConsultationFields = {
  transcript?: string | null;
};

/**
 * 백엔드 ConsultationAiSnapshot.hasEvaluableContent 와 동일.
 * 원문(transcript)이 있을 때만 LLM을 돌리므로, 없으면 폴링하지 않는다.
 */
export function hasEvaluableConsultationContent(
  values: EvaluableConsultationFields | null | undefined,
): boolean {
  const transcript = values?.transcript;
  return typeof transcript === 'string' && transcript.trim().length > 0;
}

/**
 * GET 체크리스트 1행을 폴링 비교용으로 정규화한 값.
 * 식별은 GET 항목 키(journeyStepItemId)와 overlay 매칭 키(stepNo + itemLabel)를 함께 둔다.
 */
type ChecklistFingerprintItem = {
  journeyStepItemId: number;
  stepNo: number | null;
  itemLabel: string;
  isChecked: boolean;
  latestAiFailReason: string;
  latestAiFailJudgedAt: string;
};

/**
 * 상담 저장 직후 GET 과 이후 5초 GET 을 같은 방식으로 직렬화한다.
 *
 * 비교 대상은 체크리스트 항목의 세 값이다.
 * - isChecked
 * - latestAiFailReason (trim, 없으면 빈 문자열)
 * - latestAiFailJudgedAt (GET overlay 필드. 실패 항목에만 채워지고, 통과 항목은 빈 문자열)
 *
 * 항목이 하나라도 다르면 변경이다.
 * 사유 문구가 같아도 latestAiFailJudgedAt 문자열이 스냅샷과 다르면 새 평가로 본다.
 * 시각이 지금보다 이후인지는 보지 않는다. 시계 오차를 피하려고 스냅샷과의 불일치만 본다.
 * 항목이 생기거나 빠지는 것도 JSON 배열이 달라지므로 변경이다.
 * 여정 헤더에는 judged_at 이 없으므로 GET 이 내려주는 항목 overlay 만 비교한다.
 * 첨부·메모처럼 AI 폴링과 무관한 필드는 넣지 않는다.
 */
export function buildConsultationAiJourneySnapshot(
  result: ServiceJourneyGetRes | null | undefined,
): string {
  const journey = result?.journey ?? null;
  const items: ChecklistFingerprintItem[] = [];

  for (const step of journey?.steps ?? []) {
    for (const item of step.items ?? []) {
      items.push({
        journeyStepItemId: item.journeyStepItemId,
        stepNo: step.stepNo ?? null,
        itemLabel: item.itemLabel ?? '',
        isChecked: Boolean(item.isChecked),
        latestAiFailReason: (item.latestAiFailReason ?? '').trim(),
        // 통과 항목은 GET 이 null 을 주므로 빈 문자열로 맞춰 비교한다
        latestAiFailJudgedAt: item.latestAiFailJudgedAt ?? '',
      });
    }
  }

  // 스텝 순서가 바뀌어도 같은 항목이면 같은 스냅샷이 되도록 항목 키로 정렬한다
  items.sort((a, b) => a.journeyStepItemId - b.journeyStepItemId);

  return JSON.stringify({
    currentStepNo: journey?.currentStepNo ?? null,
    items,
  });
}

/** 테스트·언마운트 정리용 — 타이머가 아직 살아 있는지 */
export function isConsultationAiJourneyPollActive(): boolean {
  return intervalId != null || timeoutId != null;
}

/** 이전 상담 저장 폴링 타이머를 모두 해제한다 */
export function stopConsultationAiJourneyPoll(): void {
  pollGeneration += 1;
  inFlight = false;

  if (intervalId != null) {
    clearInterval(intervalId);
    intervalId = null;
  }
  if (timeoutId != null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
}

async function fetchJourneyFingerprint(
  customerId: number,
): Promise<string | null> {
  try {
    const res = await getCustomerServiceJourneyApi(customerId);
    if (res?.data?.code !== '0000') {
      return null;
    }
    return buildConsultationAiJourneySnapshot(
      res.data.result as ServiceJourneyGetRes,
    );
  } catch {
    // 폴링 실패는 사용자에게 보여 주지 않는다
    return null;
  }
}

/**
 * 상담 POST/PUT 성공 후 여정 GET만 5초 간격으로 최대 1분 조회한다.
 * 틱마다 reconcile 하지 않는다. GET overlay 가 반영된 뒤 화면 훅이 다시 돌도록
 * 스냅샷이 달라진 순간에만 invalidateQueries 를 한 번 호출하고 폴링을 끝낸다.
 */
export function startConsultationAiJourneyPoll(options: {
  customerId: number;
  queryClient: QueryClient;
}): void {
  stopConsultationAiJourneyPoll();

  const { customerId, queryClient } = options;
  if (!Number.isFinite(customerId) || customerId <= 0) {
    return;
  }

  const runId = pollGeneration;
  let baseline: string | null = null;

  const compareAndMaybeStop = async (): Promise<void> => {
    if (runId !== pollGeneration) {
      return;
    }
    if (inFlight) {
      return;
    }

    inFlight = true;
    try {
      const next = await fetchJourneyFingerprint(customerId);
      if (runId !== pollGeneration) {
        return;
      }
      if (next == null) {
        return;
      }
      // 첫 성공 GET을 저장 직후 기준으로 고정하고, 이때는 무효화하지 않는다
      if (baseline == null) {
        baseline = next;
        return;
      }
      // 체크/사유/판정시각이 모두 같으면 아직 새 평가가 아닌 것으로 보고 계속 폴링한다
      if (next === baseline) {
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: ['serviceJourney', customerId],
      });
      stopConsultationAiJourneyPoll();
    } finally {
      if (runId === pollGeneration) {
        inFlight = false;
      }
    }
  };

  // 저장 직후 기준 스냅샷 (GET만, reconcile 없음)
  void compareAndMaybeStop();

  intervalId = setInterval(() => {
    void compareAndMaybeStop();
  }, CONSULTATION_AI_POLL_INTERVAL_MS);

  timeoutId = setTimeout(() => {
    if (runId !== pollGeneration) {
      return;
    }
    stopConsultationAiJourneyPoll();
  }, CONSULTATION_AI_POLL_MAX_MS);
}

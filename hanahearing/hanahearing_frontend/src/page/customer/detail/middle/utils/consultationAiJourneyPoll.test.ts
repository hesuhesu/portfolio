import { renderHook } from '@testing-library/react';
import {
  getCustomerServiceJourneyApi,
  postCustomerServiceJourneyReconcileApi,
} from '../../../../../api/customer/serviceJourney';
import { createTestQueryClient } from '../../../../../test/createTestQueryClient';
import {
  CONSULTATION_AI_POLL_INTERVAL_MS,
  CONSULTATION_AI_POLL_MAX_MS,
} from '../../../../../common/constants/consultationAiPollConstants';
import useConsultationAiJourneyPollCleanup from '../hooks/serviceJourney/useConsultationAiJourneyPollCleanup';
import type {
  ServiceJourneyGetRes,
  ServiceJourneyItemRes,
} from '../hooks/serviceJourney/useGetServiceJourney';
import {
  buildConsultationAiJourneySnapshot,
  hasEvaluableConsultationContent,
  isConsultationAiJourneyPollActive,
  startConsultationAiJourneyPoll,
  stopConsultationAiJourneyPoll,
} from './consultationAiJourneyPoll';

jest.mock('../../../../../api/customer/serviceJourney', () => ({
  getCustomerServiceJourneyApi: jest.fn(),
  postCustomerServiceJourneyReconcileApi: jest.fn(),
}));

jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '42' }),
}));

const getJourneyApi = getCustomerServiceJourneyApi as jest.Mock;
const postReconcileApi = postCustomerServiceJourneyReconcileApi as jest.Mock;

function journeyResult(overrides?: {
  isChecked?: boolean;
  latestAiFailReason?: string | null;
  latestAiFailJudgedAt?: string | null;
  extraItem?: boolean;
}): ServiceJourneyGetRes {
  const failReason =
    overrides && 'latestAiFailReason' in overrides
      ? (overrides.latestAiFailReason ?? null)
      : null;
  // 판정시각은 사유와 독립적으로 넘길 수 있다. 생략하면 사유가 있을 때만 기본값을 둔다
  const judgedAt =
    overrides && 'latestAiFailJudgedAt' in overrides
      ? (overrides.latestAiFailJudgedAt ?? null)
      : failReason
        ? '2026-10-29T00:00:00'
        : null;
  const items: ServiceJourneyItemRes[] = [
    {
      journeyStepItemId: 100,
      journeyStepId: 10,
      templateItemId: 1,
      itemLabel: '하나케어 앱 안내',
      requiredYn: false,
      points: 1,
      isChecked: overrides?.isChecked ?? false,
      checkedBy: null,
      checkedAt: null,
      latestAiFailReason: failReason,
      latestAiFailJudgedAt: judgedAt,
    },
  ];

  if (overrides?.extraItem) {
    items.push({
      journeyStepItemId: 101,
      journeyStepId: 10,
      templateItemId: 2,
      itemLabel: '전국 8대 무상수리 안내',
      requiredYn: false,
      points: 1,
      isChecked: false,
      checkedBy: null,
      checkedAt: null,
      latestAiFailReason: null,
      latestAiFailJudgedAt: null,
    });
  }

  return {
    focus: null,
    journey: {
      serviceJourneyId: 1,
      customerId: 42,
      saleId: null,
      experienceId: null,
      currentStepNo: 5,
      completedAt: null,
      steps: [
        {
          journeyStepId: 10,
          stepNo: 5,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
          items,
        },
      ],
    },
  };
}

function okRes(result: ServiceJourneyGetRes) {
  return { data: { code: '0000', result } };
}

/** 레거시 fake timer에서도 mockResolvedValue then이 돌도록 실제 setImmediate를 쓴다 */
async function flushPromises() {
  await new Promise<void>((resolve) => {
    jest.requireActual('timers').setImmediate(resolve);
  });
}

describe('consultationAiJourneyPoll', () => {
  beforeEach(() => {
    // Promise/microtask는 실제 시계로 두고, setInterval/setTimeout만 가짜로 둔다
    jest.useFakeTimers({ legacyFakeTimers: true });
    stopConsultationAiJourneyPoll();
    getJourneyApi.mockReset();
    postReconcileApi.mockReset();
  });

  afterEach(() => {
    stopConsultationAiJourneyPoll();
    jest.useRealTimers();
  });

  test('원문이 있을 때만 평가 대상으로 본다', () => {
    expect(hasEvaluableConsultationContent({ transcript: '상담 원문' })).toBe(
      true,
    );
    expect(hasEvaluableConsultationContent({ transcript: '   ' })).toBe(false);
    expect(hasEvaluableConsultationContent({ transcript: '' })).toBe(false);
    expect(hasEvaluableConsultationContent({ transcript: null })).toBe(false);
  });

  test('체크·사유·판정시각이 모두 같으면 스냅샷이 같다', () => {
    const a = buildConsultationAiJourneySnapshot(
      journeyResult({
        latestAiFailReason: '원문에 해당 안내가 없습니다.',
        latestAiFailJudgedAt: '2026-10-29T00:00:00',
      }),
    );
    const b = buildConsultationAiJourneySnapshot(
      journeyResult({
        latestAiFailReason: '원문에 해당 안내가 없습니다.',
        latestAiFailJudgedAt: '2026-10-29T00:00:00',
      }),
    );
    expect(a).toBe(b);
  });

  test('사유 문구가 같아도 판정시각이 다르면 스냅샷이 다르다', () => {
    const a = buildConsultationAiJourneySnapshot(
      journeyResult({
        latestAiFailReason: '원문에 해당 안내가 없습니다.',
        latestAiFailJudgedAt: '2026-10-29T00:00:00',
      }),
    );
    const b = buildConsultationAiJourneySnapshot(
      journeyResult({
        latestAiFailReason: '원문에 해당 안내가 없습니다.',
        latestAiFailJudgedAt: '2026-10-29T00:00:05',
      }),
    );
    expect(a).not.toBe(b);
  });

  test('항목이 생기면 스냅샷이 다르다', () => {
    const a = buildConsultationAiJourneySnapshot(journeyResult());
    const b = buildConsultationAiJourneySnapshot(
      journeyResult({ extraItem: true }),
    );
    expect(a).not.toBe(b);
  });

  test('여정 상태가 달라지면 무효화하고 폴링을 중단한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');
    getJourneyApi
      .mockResolvedValueOnce(okRes(journeyResult()))
      .mockResolvedValueOnce(
        okRes(
          journeyResult({
            latestAiFailReason: '원문에 해당 안내가 없습니다.',
          }),
        ),
      );

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();
    expect(isConsultationAiJourneyPollActive()).toBe(true);
    expect(postReconcileApi).not.toHaveBeenCalled();

    jest.advanceTimersByTime(CONSULTATION_AI_POLL_INTERVAL_MS);
    await flushPromises();

    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({ queryKey: ['serviceJourney', 42] }),
    );
    expect(isConsultationAiJourneyPollActive()).toBe(false);
    expect(postReconcileApi).not.toHaveBeenCalled();
  });

  test('사유가 같아도 판정시각이 바뀌면 무효화하고 폴링을 중단한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');
    getJourneyApi
      .mockResolvedValueOnce(
        okRes(
          journeyResult({
            latestAiFailReason: '원문에 해당 안내가 없습니다.',
            latestAiFailJudgedAt: '2026-10-29T00:00:00',
          }),
        ),
      )
      .mockResolvedValueOnce(
        okRes(
          journeyResult({
            latestAiFailReason: '원문에 해당 안내가 없습니다.',
            latestAiFailJudgedAt: '2026-10-29T00:00:05',
          }),
        ),
      );

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();
    expect(isConsultationAiJourneyPollActive()).toBe(true);
    expect(spy).not.toHaveBeenCalled();

    jest.advanceTimersByTime(CONSULTATION_AI_POLL_INTERVAL_MS);
    await flushPromises();

    expect(spy).toHaveBeenCalledWith(
      expect.objectContaining({ queryKey: ['serviceJourney', 42] }),
    );
    expect(isConsultationAiJourneyPollActive()).toBe(false);
  });

  test('체크·사유·판정시각이 모두 같으면 5초 후에도 폴링을 이어 간다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');
    getJourneyApi.mockResolvedValue(
      okRes(
        journeyResult({
          latestAiFailReason: '원문에 해당 안내가 없습니다.',
          latestAiFailJudgedAt: '2026-10-29T00:00:00',
        }),
      ),
    );

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();

    jest.advanceTimersByTime(CONSULTATION_AI_POLL_INTERVAL_MS);
    await flushPromises();

    expect(spy).not.toHaveBeenCalled();
    expect(isConsultationAiJourneyPollActive()).toBe(true);
  });

  test('1분이 지나도 같으면 조용히 중단한다', async () => {
    const qc = createTestQueryClient();
    const spy = jest.spyOn(qc, 'invalidateQueries');
    getJourneyApi.mockResolvedValue(okRes(journeyResult()));

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();

    jest.advanceTimersByTime(CONSULTATION_AI_POLL_MAX_MS);
    await flushPromises();

    expect(spy).not.toHaveBeenCalled();
    expect(isConsultationAiJourneyPollActive()).toBe(false);
  });

  test('연속 저장 시 이전 타이머를 지우고 새 폴링만 남긴다', async () => {
    const qc = createTestQueryClient();
    getJourneyApi.mockResolvedValue(okRes(journeyResult()));

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();
    const callsAfterFirst = getJourneyApi.mock.calls.length;

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();
    const callsAfterSecond = getJourneyApi.mock.calls.length;

    jest.advanceTimersByTime(CONSULTATION_AI_POLL_INTERVAL_MS);
    await flushPromises();

    // 기준 GET 2회 + 살아 있는 인터벌 1회만 추가된다
    expect(getJourneyApi.mock.calls.length).toBe(callsAfterSecond + 1);
    expect(callsAfterSecond).toBeGreaterThan(callsAfterFirst);
    expect(isConsultationAiJourneyPollActive()).toBe(true);
  });

  test('언마운트 시 폴링 타이머를 해제한다', async () => {
    const qc = createTestQueryClient();
    getJourneyApi.mockResolvedValue(okRes(journeyResult()));

    startConsultationAiJourneyPoll({ customerId: 42, queryClient: qc });
    await flushPromises();
    expect(isConsultationAiJourneyPollActive()).toBe(true);

    const { unmount } = renderHook(() => useConsultationAiJourneyPollCleanup());
    unmount();

    expect(isConsultationAiJourneyPollActive()).toBe(false);
    const callsAfterUnmount = getJourneyApi.mock.calls.length;
    jest.advanceTimersByTime(CONSULTATION_AI_POLL_INTERVAL_MS);
    await flushPromises();
    expect(getJourneyApi.mock.calls.length).toBe(callsAfterUnmount);
  });
});

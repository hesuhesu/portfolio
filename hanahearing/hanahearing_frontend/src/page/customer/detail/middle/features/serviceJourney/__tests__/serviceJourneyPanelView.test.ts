import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';
import {
  computeJourneyChecklistProgress,
  formatStepDateLabel,
  getStep10ScheduledDisplayFallback,
  getStep11ScheduledDisplayFallback,
  getStep12ScheduledDisplayFallback,
} from '../view/serviceJourneyPanelView';

describe('computeJourneyChecklistProgress', () => {
  test('체크리스트 점수 비율로 진행률을 계산한다', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 1,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 1,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
          items: [
            {
              journeyStepItemId: 1,
              templateItemId: 1,
              itemLabel: '항목 A',
              points: 10,
              isChecked: true,
              isRequired: false,
              ruleType: 'MANUAL',
            },
            {
              journeyStepItemId: 2,
              templateItemId: 2,
              itemLabel: '항목 B',
              points: 4,
              isChecked: false,
              isRequired: false,
              ruleType: 'MANUAL',
            },
          ],
        },
      ],
    };

    expect(computeJourneyChecklistProgress(journey)).toEqual({
      ratio: 10 / 14,
      percentText: 71,
    });
  });

  test('여정 완료 시 100%를 고정한다', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 12,
      completedAt: '2026-07-08T10:00:00',
      steps: [
        {
          journeyStepId: 1,
          stepNo: 1,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-01T10:00:00',
          items: [
            {
              journeyStepItemId: 1,
              templateItemId: 1,
              itemLabel: '항목 A',
              points: 10,
              isChecked: false,
              isRequired: false,
              ruleType: 'MANUAL',
            },
          ],
        },
      ],
    };

    expect(computeJourneyChecklistProgress(journey)).toEqual({
      ratio: 1,
      percentText: 100,
    });
  });
});

describe('getStep10ScheduledDisplayFallback', () => {
  test('스텝8 완료가 없으면 null', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 10,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(getStep10ScheduledDisplayFallback(journey)).toBeNull();
  });

  test('스텝8 완료 시 +2개월 M.D 문자열', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 10,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
      ],
    };
    expect(getStep10ScheduledDisplayFallback(journey)).toBe('3.15');
  });
});

describe('getStep11ScheduledDisplayFallback', () => {
  test('스텝8 완료 시 +3개월 M.D 문자열', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 11,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
      ],
    };
    expect(getStep11ScheduledDisplayFallback(journey)).toBe('4.15');
  });
});

describe('getStep12ScheduledDisplayFallback', () => {
  test('스텝8 완료 시 +6개월 M.D 문자열', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 12,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
      ],
    };
    expect(getStep12ScheduledDisplayFallback(journey)).toBe('7.15');
  });
});

describe('formatStepDateLabel step8', () => {
  test('scheduledDate 없으면 착용 완료일 표시', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 9,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-11-02T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 9,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-12-02',
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(8, journey)).toBe('11.2');
  });

  test('scheduledDate가 있으면 예정일 우선 표시', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 9,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-10-30',
          stepMemo: null,
          completedAt: '2026-11-02T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 9,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-12-02',
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(8, journey)).toBe('10.30');
  });
});

describe('formatStepDateLabel step10', () => {
  test('scheduledDate가 있으면 해당 날짜 표시', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 10,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 10,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-03-20',
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(10, journey)).toBe('3.20');
  });

  test('scheduledDate 없으면 스텝8 완료 +2개월', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 10,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 10,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(10, journey)).toBe('3.15');
  });
});

describe('formatStepDateLabel step11', () => {
  test('scheduledDate가 있으면 해당 날짜 표시', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 11,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 11,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-04-20',
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(11, journey)).toBe('4.20');
  });

  test('scheduledDate 없으면 스텝8 완료 +3개월', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 11,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 11,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(11, journey)).toBe('4.15');
  });
});

describe('formatStepDateLabel step12', () => {
  test('scheduledDate가 있으면 해당 날짜 표시', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 12,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 12,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: '2026-07-20',
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(12, journey)).toBe('7.20');
  });

  test('scheduledDate 없으면 스텝8 완료 +6개월', () => {
    const journey: ServiceJourneyRes = {
      serviceJourneyId: 1,
      customerId: 1,
      saleId: null,
      experienceId: null,
      currentStepNo: 12,
      completedAt: null,
      steps: [
        {
          journeyStepId: 1,
          stepNo: 8,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: '2026-01-15T10:00:00',
        },
        {
          journeyStepId: 2,
          stepNo: 12,
          contextType: 'COMMON',
          contextId: null,
          scheduledDate: null,
          stepMemo: null,
          completedAt: null,
        },
      ],
    };
    expect(formatStepDateLabel(12, journey)).toBe('7.15');
  });
});

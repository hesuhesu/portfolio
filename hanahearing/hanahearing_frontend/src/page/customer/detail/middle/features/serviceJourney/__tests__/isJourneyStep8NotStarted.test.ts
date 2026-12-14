import type { ServiceJourneyRes } from '../../../hooks/serviceJourney/useGetServiceJourney';
import { isJourneyStep8NotStarted } from '../logic/isJourneyStep8NotStarted';

const baseJourney = (
  overrides: Partial<ServiceJourneyRes> = {},
): ServiceJourneyRes => ({
  serviceJourneyId: 1,
  customerId: 1,
  saleId: null,
  experienceId: null,
  currentStepNo: 7,
  completedAt: null,
  steps: [],
  ...overrides,
});

describe('isJourneyStep8NotStarted', () => {
  test('여정이 없으면 미시작으로 본다', () => {
    expect(isJourneyStep8NotStarted(null)).toBe(true);
    expect(isJourneyStep8NotStarted(undefined)).toBe(true);
  });

  test('현재 스텝이 8 미만이고 착용 시각이 없으면 미시작', () => {
    expect(isJourneyStep8NotStarted(baseJourney())).toBe(true);
  });

  test('현재 스텝이 8 이상이면 재시작 허용', () => {
    expect(isJourneyStep8NotStarted(baseJourney({ currentStepNo: 8 }))).toBe(
      false,
    );
  });

  test('착용 스텝 startedAt이 있으면 재시작 허용', () => {
    expect(
      isJourneyStep8NotStarted(
        baseJourney({
          steps: [
            {
              journeyStepId: 8,
              stepNo: 8,
              contextType: 'SALE',
              contextId: 1,
              scheduledDate: null,
              stepMemo: null,
              startedAt: '2026-04-01T09:00:00',
              completedAt: null,
            },
          ],
        }),
      ),
    ).toBe(false);
  });

  test('착용 스텝 completedAt이 있으면 재시작 허용', () => {
    expect(
      isJourneyStep8NotStarted(
        baseJourney({
          steps: [
            {
              journeyStepId: 8,
              stepNo: 8,
              contextType: 'SALE',
              contextId: 1,
              scheduledDate: null,
              stepMemo: null,
              startedAt: null,
              completedAt: '2026-04-02T09:00:00',
            },
          ],
        }),
      ),
    ).toBe(false);
  });

  test('여정 헤더가 완료면 재시작 허용', () => {
    expect(
      isJourneyStep8NotStarted(
        baseJourney({
          currentStepNo: 12,
          completedAt: '2026-10-01T00:00:00',
        }),
      ),
    ).toBe(false);
  });
});

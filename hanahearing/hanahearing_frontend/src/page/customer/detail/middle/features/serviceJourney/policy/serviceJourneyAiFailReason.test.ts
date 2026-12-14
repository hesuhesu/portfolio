import type { ServiceJourneyItemRes } from '../../../hooks/serviceJourney/useGetServiceJourney';
import { canShowAiFailReason } from './serviceJourneyAiFailReason';

function item(
  overrides: Partial<ServiceJourneyItemRes> = {},
): ServiceJourneyItemRes {
  return {
    journeyStepItemId: 1,
    journeyStepId: 1,
    templateItemId: 1,
    itemLabel: '현장청음(카드생성)',
    requiredYn: false,
    points: 1,
    isChecked: false,
    checkedBy: null,
    checkedAt: null,
    latestAiFailReason: '원문에 해당 안내가 없습니다.',
    latestAiFailJudgedAt: '2026-10-25T15:02:00',
    ...overrides,
  };
}

describe('canShowAiFailReason', () => {
  test('사유가 있고 미체크이면 스텝·라벨과 무관하게 툴팁을 연다', () => {
    expect(
      canShowAiFailReason(
        item({
          itemLabel: 'HAF360 가상음향환경 시뮬레이션',
          isChecked: false,
        }),
      ),
    ).toBe(true);
  });

  test('체크된 항목은 사유가 있어도 툴팁을 숨긴다', () => {
    expect(canShowAiFailReason(item({ isChecked: true }))).toBe(false);
  });

  test('사유가 없으면 툴팁을 숨긴다', () => {
    expect(
      canShowAiFailReason(
        item({ latestAiFailReason: null, latestAiFailJudgedAt: null }),
      ),
    ).toBe(false);
  });
});

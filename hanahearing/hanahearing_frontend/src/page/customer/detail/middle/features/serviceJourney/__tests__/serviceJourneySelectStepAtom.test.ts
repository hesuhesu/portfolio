import { resolveJourneyRestartSelectStepNo } from '../../../state/serviceJourneySelectStepAtom';

describe('resolveJourneyRestartSelectStepNo', () => {
  test('payload가 없으면 착용 스텝 8을 반환한다', () => {
    expect(resolveJourneyRestartSelectStepNo()).toBe(8);
    expect(resolveJourneyRestartSelectStepNo(null)).toBe(8);
    expect(resolveJourneyRestartSelectStepNo({})).toBe(8);
  });

  test('fromStepNo가 있으면 그 번호를 반환한다', () => {
    expect(resolveJourneyRestartSelectStepNo({ fromStepNo: 8 })).toBe(8);
  });
});

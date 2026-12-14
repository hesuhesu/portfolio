import { isCardOnlyExperienceType } from '../../../../../../../experience/experienceType';
import {
  canStartExperienceSalePayment,
  shouldShowExperienceSaleTab,
} from './experienceSalePolicy';

describe('experienceSalePolicy', () => {
  test('체험착용은 판매 탭을 보여 준다', () => {
    expect(isCardOnlyExperienceType('EXP')).toBe(false);
    expect(shouldShowExperienceSaleTab(false)).toBe(true);
  });

  test('현장청음은 판매 탭을 숨긴다', () => {
    expect(isCardOnlyExperienceType('ONSITE')).toBe(true);
    expect(
      shouldShowExperienceSaleTab(isCardOnlyExperienceType('ONSITE')),
    ).toBe(false);
  });

  test('활성 결제가 없으면 판매 결제 CTA를 숨긴다', () => {
    expect(
      canStartExperienceSalePayment({ saleAt: null, retrieveAt: null }, 0),
    ).toBe(false);
  });

  test('선수금이 있고 미판매·미회수이면 판매 결제 CTA를 보여 준다', () => {
    expect(
      canStartExperienceSalePayment({ saleAt: null, retrieveAt: null }, 1),
    ).toBe(true);
  });

  test('판매일시가 있으면 판매 결제 CTA를 숨긴다', () => {
    expect(
      canStartExperienceSalePayment(
        { saleAt: '2026-10-27', retrieveAt: null },
        1,
      ),
    ).toBe(false);
  });
});

import { defaultExperience, defaultExperienceBasicData } from './interface';
import { resolveExperienceId } from './resolveExperienceId';

describe('resolveExperienceId', () => {
  test('ExperienceType.basicData.experienceId에서 추출', () => {
    expect(
      resolveExperienceId({
        ...defaultExperience,
        basicData: { ...defaultExperienceBasicData, experienceId: 347 },
      }),
    ).toBe(347);
  });

  test('middle 카드 형태(최상위 experienceId)에서 추출', () => {
    expect(
      resolveExperienceId({
        ...defaultExperience,
        experienceId: 347,
      } as Parameters<typeof resolveExperienceId>[0]),
    ).toBe(347);
  });

  test('{ experienceId: ExperienceType } 잘못 중첩 시 내부 basicData에서 추출', () => {
    const nested = {
      ...defaultExperience,
      basicData: { ...defaultExperienceBasicData, experienceId: 347 },
    };
    expect(
      resolveExperienceId({
        experienceId: nested,
      } as Parameters<typeof resolveExperienceId>[0]),
    ).toBe(347);
  });
});

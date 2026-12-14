import { ExperienceType } from './interface';

type ExperienceIdSource = ExperienceType & { experienceId?: unknown };

/** refund·retrieve 등 API용 체험 ID (ExperienceType / middle 카드 / 잘못 중첩된 객체) */
export function resolveExperienceId(
  source: ExperienceIdSource,
): number | undefined {
  const fromBasic = source.basicData?.experienceId;
  if (typeof fromBasic === 'number' && fromBasic > 0) {
    return fromBasic;
  }

  const top = source.experienceId;
  if (typeof top === 'number' && top > 0) {
    return top;
  }

  // `{ experienceId: ExperienceType }` 형태로 잘못 전달된 경우
  if (top && typeof top === 'object' && 'basicData' in (top as object)) {
    return resolveExperienceId(top as ExperienceIdSource);
  }

  return undefined;
}

/** 체험(T) 구분 코드 — API·DB experience_type 값 */
export const EXPERIENCE_TYPE = {
  EXP: 'EXP',
  RENT: 'RENT',
  /** 현장청음: 결제·재고·판매 프로세스 없이 체험카드만 등록 */
  ONSITE: 'ONSITE',
} as const;

export type ExperienceTypeCode =
  (typeof EXPERIENCE_TYPE)[keyof typeof EXPERIENCE_TYPE];

/** 저장된 구분의 표시명. 백엔드 ExperienceTypeEnum.label과 같음 */
export const EXPERIENCE_TYPE_LABEL: Record<ExperienceTypeCode, string> = {
  [EXPERIENCE_TYPE.EXP]: '체험착용',
  [EXPERIENCE_TYPE.RENT]: '대여',
  [EXPERIENCE_TYPE.ONSITE]: '현장청음',
};

/** 체험 구분 코드의 표시명. 알 수 없으면 빈 문자열 */
export const experienceTypeNameOf = (type?: string | null): string =>
  type && type in EXPERIENCE_TYPE_LABEL
    ? EXPERIENCE_TYPE_LABEL[type as ExperienceTypeCode]
    : '';

/** 현장청음 — 결제·재고·동의서 없이 카드만 등록 */
export const isCardOnlyExperienceType = (type?: string | null): boolean =>
  type === EXPERIENCE_TYPE.ONSITE;

/** 카드 전용 구분의 상태 뱃지 문구. 없으면 빈 문자열 */
export const cardOnlyExperienceStatusLabel = (type?: string | null): string => {
  if (!isCardOnlyExperienceType(type)) {
    return '';
  }
  return EXPERIENCE_TYPE_LABEL[type as ExperienceTypeCode] ?? '';
};

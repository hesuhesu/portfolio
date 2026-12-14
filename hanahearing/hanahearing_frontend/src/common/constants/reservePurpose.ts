/** 예약 목적 코드·라벨 정본 (백엔드 ReservePurpose enum 1~11) */
export type ReservePurposeGroup = 'GENERAL' | 'TOP_LEVEL';

export type ReservePurposeOption = {
  value: number;
  label: string;
  group: ReservePurposeGroup;
};

/** 신규 등록 기본 목적 — 일반-일반 */
export const DEFAULT_RESERVE_PURPOSE = 1;

/** 조회용 전체 라벨 */
const PURPOSE_LABEL_BY_CODE: Record<number, string> = {
  1: '일반-일반',
  2: '일반-신규상담',
  3: '일반-착용',
  4: '일반-착용검사',
  5: '수리',
  6: '출장',
  7: '일반-구매',
  8: '일반-기록상담',
  9: '일반-실이측정',
  10: '일반-정기관리',
  11: '소리조절',
};

/** 일반 하위 (1~4, 7~10) */
export const RESERVE_PURPOSE_GENERAL_OPTIONS: ReservePurposeOption[] = [
  { value: 1, label: '일반-일반', group: 'GENERAL' },
  { value: 2, label: '일반-신규상담', group: 'GENERAL' },
  { value: 3, label: '일반-착용', group: 'GENERAL' },
  { value: 4, label: '일반-착용검사', group: 'GENERAL' },
  { value: 7, label: '일반-구매', group: 'GENERAL' },
  { value: 8, label: '일반-기록상담', group: 'GENERAL' },
  { value: 9, label: '일반-실이측정', group: 'GENERAL' },
  { value: 10, label: '일반-정기관리', group: 'GENERAL' },
];

export const RESERVE_PURPOSE_TOP_LEVEL_OPTIONS: ReservePurposeOption[] = [
  { value: 11, label: '소리조절', group: 'TOP_LEVEL' },
  { value: 5, label: '수리', group: 'TOP_LEVEL' },
  { value: 6, label: '출장', group: 'TOP_LEVEL' },
];

export const RESERVE_PURPOSE_OPTIONS: ReservePurposeOption[] = [
  ...RESERVE_PURPOSE_GENERAL_OPTIONS,
  ...RESERVE_PURPOSE_TOP_LEVEL_OPTIONS,
];

export function purposeLabel(code: number | null | undefined): string {
  if (code == null) {
    return '';
  }
  return PURPOSE_LABEL_BY_CODE[code] ?? '';
}

/** 캘린더·간략 UI용 — 일반- 접두사 제거 */
export function purposeDisplayLabel(label: string): string {
  return label.replace(/^일반-/, '');
}

/** 예약 목적 대괄호 표기 (대시보드 캘린더 등) */
export function purposeBracketLabel(purposeName: string): string {
  return `[${purposeDisplayLabel(purposeName)}]`;
}

/** 일반 하위 목적(1~4, 7~10) */
export function isGeneralPurpose(code: number): boolean {
  return code === 1 || (code >= 2 && code <= 4) || (code >= 7 && code <= 10);
}

/** 고객조회 라디오 행 — 소리조절·수리·출장 */
export const RESERVE_PURPOSE_TOP_LEVEL_RADIO = [
  { value: 11, label: '소리조절' },
  { value: 5, label: '수리' },
  { value: 6, label: '출장' },
] as const;

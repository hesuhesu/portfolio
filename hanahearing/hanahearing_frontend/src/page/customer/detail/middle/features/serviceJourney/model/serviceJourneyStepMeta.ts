/** 퍼블 12스텝 고정 라벨 — 타임라인에 쓰이고, 날짜·완료 여부는 GET journey로만 반영 */
export type JourneyStepMeta = {
  stepNo: number;
  sectionTitle: string;
  title: string;
};

export const JOURNEY_STEP_META: JourneyStepMeta[] = [
  { stepNo: 1, sectionTitle: '사전 단계', title: '예약/내원' },
  { stepNo: 2, sectionTitle: '사전 단계', title: '설문지' },
  { stepNo: 3, sectionTitle: '검사', title: '순음검사' },
  { stepNo: 4, sectionTitle: '검사', title: '어음검사' },
  { stepNo: 5, sectionTitle: '상담·피팅', title: '상담' },
  { stepNo: 6, sectionTitle: '상담·피팅', title: '청음' },
  { stepNo: 7, sectionTitle: '상담·피팅', title: '구매판매' },
  { stepNo: 8, sectionTitle: '사후관리', title: '착용' },
  { stepNo: 9, sectionTitle: '사후관리', title: '기록상담' },
  { stepNo: 10, sectionTitle: '사후관리', title: '착용검사' },
  { stepNo: 11, sectionTitle: '사후관리', title: '실이측정' },
  { stepNo: 12, sectionTitle: '사후관리', title: '정기관리' },
];

/** 퍼블 스텝 개수 — 진행률·nextStep 상한에 사용 */
export const TOTAL_JOURNEY_STEPS = JOURNEY_STEP_META.length;

export const SERVICE_JOURNEY_SECTION_ORDER = [
  '사전 단계',
  '검사',
  '상담·피팅',
  '사후관리',
] as const;

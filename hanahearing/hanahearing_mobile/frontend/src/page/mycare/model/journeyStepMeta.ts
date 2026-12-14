/** PC serviceJourneyStepMeta.ts 정본 — 12스텝 라벨·섹션·고정 카피 */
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

export const TOTAL_JOURNEY_STEPS = JOURNEY_STEP_META.length;

export const SERVICE_JOURNEY_SECTION_ORDER = [
  '사전 단계',
  '검사',
  '상담·피팅',
  '사후관리',
] as const;

/** 섹션별 퍼블 설명 문구 */
export const SECTION_DESCRIPTIONS: Record<
  (typeof SERVICE_JOURNEY_SECTION_ORDER)[number],
  string
> = {
  '사전 단계': '정밀 평가부터 체험 피팅까지',
  검사: '정확한 청력 진단을 위한 검사',
  '상담·피팅': '맞춤 피팅과 첫 적응',
  사후관리: '평생 함께하는 청각 파트너',
};

/** 섹션 CSS 클래스(sec1~sec4) */
export const SECTION_CSS_CLASS: Record<
  (typeof SERVICE_JOURNEY_SECTION_ORDER)[number],
  string
> = {
  '사전 단계': 'sec1',
  검사: 'sec2',
  '상담·피팅': 'sec3',
  사후관리: 'sec4',
};

/** 로드맵 4구역 라벨(퍼블) */
export const ROADMAP_SECTION_LABELS = [
  '사전단계',
  '검사',
  '상담 · 피팅',
  '사후관리',
] as const;

/** 스텝 카드 부제 — 고정 카피 */
export const JOURNEY_STEP_SUBTITLES: Record<number, string> = {
  1: '전화상담·예약·첫방문',
  2: '사전설문·K-APHAB 기초 평가',
  3: '청력 정밀 측정',
  4: '말소리 이해도 평가',
  5: '검사 결과 안내·케어 서비스 설명',
  6: '가상음향체험·브랜드비교청음',
  7: '제품선택·결제·계약서수령',
  8: '첫착용·사용법교육·앱연동',
  9: '착용후 약 1주 후·맞춤조절',
  10: '착용후 약 3주 후·효과확인',
  11: '착용후 약 5주 후·정밀검증',
  12: '6개월마다 지속관리',
};

/** 스텝 상세 내용 — 고정 카피 */
export const JOURNEY_STEP_CONTENTS: Record<number, string> = {
  1: '전화 또는 하나케어 앱을 통해 상담 예약을 접수합니다. 예약이 확정되면 앱 초대 링크가 포함된 안내 문자를 받게 됩니다.',
  2: '첫 방문 전 보청기 및 이과적 질환에 대한 사전 설문을 작성합니다. 내원 당일에는 K-APHAB 설문을 통해 현재 듣기 상태를 기록합니다.',
  3: '헤드폰을 착용하고 다양한 높낮이의 소리를 들으며, 각 귀의 청력 상태를 정밀하게 측정합니다.',
  4: '실제 말소리를 얼마나 잘 알아듣는지, 편안한 소리 크기와 불편한 소리 크기는 어느 정도인지 평가합니다. 보청기 선택과 세팅에 중요한 기준이 됩니다.',
  5: '검사 결과를 쉽게 설명드리고, 하나히어링의 12단계 관리 흐름과 전국 어디서나 받을 수 있는 무상 케어 서비스를 안내합니다.',
  6: '실생활과 유사한 가상 음향 환경에서 여러 브랜드의 보청기를 직접 비교해 봅니다. 나에게 가장 잘 맞는 소리를 찾을 수 있습니다.',
  7: '나에게 맞는 보청기를 최종 선택하고 결제합니다. 보증기간과 소비자 권리가 명시된 계약서를 서면 또는 카카오톡으로 받게 됩니다.',
  8: '보청기를 처음 착용하고, 착용·탈착 방법과 관리법을 배웁니다. 하나케어 앱과 연동하여 매일의 소리 경험을 기록할 수 있도록 안내합니다.',
  9: '앱에 기록한 청취 경험을 바탕으로 불편사항을 확인하고, 소리를 더 편안하게 조절합니다. 필요한 경우 TV 스트리머 등 보조기기도 안내합니다.',
  10: '보청기 착용 전후의 듣기 능력을 비교 측정합니다. 기록된 피드백을 반영하여 소리를 더 세밀하게 조절합니다.',
  11: 'K-APHAB 사후 설문을 작성하여 착용 전과 비교합니다. 실이측정(귓속 음압 측정)으로 보청기가 목표대로 작동하는지 정밀 검증하고, 필요 시 재조정합니다.',
  12: '6개월마다 청력 변화를 확인하고, 보청기 소리를 다시 조절합니다. 최종 만족도 설문을 통해 장기 사용 효과를 확인하며, 전국 어디서나 무상으로 정기 관리를 받으실 수 있습니다.',
};

/** 스텝 카드 제목 표시 — 12단계 왕관·가운데점 여백 */
export function formatStepDisplayTitle(stepNo: number, title: string): string {
  if (stepNo === 12) {
    return `👑 ${title}`;
  }
  return title.replace(/·/g, ' · ');
}

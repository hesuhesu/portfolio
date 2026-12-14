/** 보청기 가이드 단계 콘텐츠 */
export const FITTING_GUIDE_TOTAL = 4;

export type FittingGuideStep = {
  title: string;
  body: string;
  /** public/assets/icons/ 하위 파일명 — 나중에 교체 */
  icon: string;
};

export const FITTING_GUIDE_STEPS: FittingGuideStep[] = [
  {
    title: '보청기란?',
    icon: 'hear_icon.svg',
    body: '보청기는 작은 소리를 또렷하게 증폭해 일상 대화를 편하게 만들어주는 의료기기입니다. 처음에는 주변 소리가 크게 들려 어색할 수 있지만, 매일 조금씩 사용하며 적응 기간을 갖는 것이 중요합니다.',
  },
  {
    title: '착용과 관리',
    icon: 'guide_icon2.svg',
    body: '착용 전 손을 깨끗이 씻고, 귀에 부드럽게 밀착되도록 끼워주세요. 취침 시에는 분리해 건조 케이스에 보관하고, 주 1회 부드러운 천으로 닦아 청결을 유지합니다. 물이나 헤어 제품에 노출되지 않도록 주의하세요.',
  },
  {
    title: '배터리와 충전',
    icon: 'guide_icon3.svg',
    body: '충전식 모델은 매일 잠자리에 들기 전 거치대에 올려 충전합니다. 일회용 배터리 모델은 소리가 작아지면 즉시 교체하고, 사용하지 않을 때는 배터리실을 열어 두는 것이 수명을 늘리는 데 도움이 됩니다.',
  },
  {
    title: '적응 기간 팁',
    icon: 'guide_icon4.svg',
    body: '처음 2주는 조용한 실내에서 짧게 사용하고 점차 야외·다중 화자 환경으로 늘려가세요. 불편함이 지속되면 매장에 방문해 전문가의 미세 조정(피팅)을 받으면 훨씬 편안하게 사용할 수 있습니다.',
  },
];

export type StepStatus = 'pending' | 'active' | 'done';

export interface CareJourneyStep {
  id: number;
  stepLabel: string;
  date: string;
  status: StepStatus;
  title: string;
  subtitle: string;
  detail?: string;
  icon: React.ReactNode;
}

export const careJourneyDetailItems = [
  {
    title: '👂🏻 청력 평가',
    desc: '순음·어음 검사로 청력 변화를 정기 측정하고 보청기 성능을 최적화합니다.',
  },
  {
    title: '📶 주파수 피팅',
    desc: '청력 상태와 환경에 맞춰 보청기 주파수를 360도 음향 스피커로 세밀 조정합니다.',
  },
  {
    title: '🦻🏻 착용 후 청취력 평가',
    desc: '보청기 착용 후 말소리 이해도와 소리 인식도를 분석하여 세부 조정합니다.',
  },
  {
    title: '🛠️ 망손잡이 파손 수리',
    desc: '사용 중 마모·파손된 손잡이를 빠르고 신속하게 수리합니다.',
  },
  {
    title: '🔩 ️쉘 코팅·크랙 수리',
    desc: '외부 쉘의 크랙이나 마모를 보수하고 코팅 처리로 내구성을 강화합니다.',
  },
  {
    title: '🔀 이어몰드·이어돔 교체',
    desc: '변형된 이어몰드와 마모된 RIC 이어돔을 무상 수리·교체합니다.',
  },
  {
    title: '🚪 도어락 파손 수리',
    desc: '파손된 도어락을 신속히 수리하여 보청기가 정상 작동하도록 합니다.',
  },
  {
    title: '🧹 제습·청소',
    desc: '내부 습기와 먼지를 주기적으로 제거하여 깨끗하고 선명한 소리를 유지합니다.',
  },
];

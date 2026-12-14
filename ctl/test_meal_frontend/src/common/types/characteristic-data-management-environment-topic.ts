/**
 * 지표 및 데이터 관리 > 환경 — 상단 토픽(드롭다운) 공통 네비 설정.
 * 메뉴(useHeaderMenu / Menu) 기본 진입 경로와 맞춤.
 */
export type CharacteristicEnvironmentTopicNavItem = {
  /** CustomSelectC value */
  value: string;
  label: string;
  /** goToNavigation 첫 인자( VITE_BASE_URL 제외 경로 ) */
  defaultPath: string;
  /** location.pathname 에 포함되면 이 토픽으로 간주 */
  matchPattern: string;
};

export const CHARACTERISTIC_DATA_MANAGEMENT_ENVIRONMENT_TOPIC_NAV_ITEMS: CharacteristicEnvironmentTopicNavItem[] =
  [
    {
      value: 'ghg',
      label: '탄소 배출량(GHG)',
      defaultPath:
        'characteristic-data-management/environment/ghg/integrated-data-management',
      matchPattern: '/environment/ghg',
    },
    {
      value: 'energy-management',
      label: '에너지 관리',
      defaultPath:
        'characteristic-data-management/environment/energy-management',
      matchPattern: '/environment/energy-management',
    },
    {
      value: 'atmosphere',
      label: '대기',
      defaultPath: 'characteristic-data-management/environment/atmosphere',
      matchPattern: '/environment/atmosphere',
    },
    {
      value: 'water-quality',
      label: '수질',
      defaultPath: 'characteristic-data-management/environment/water-quality',
      matchPattern: '/environment/water-quality',
    },
    {
      value: 'circular-economy',
      label: '순환경제(폐기물)',
      defaultPath:
        'characteristic-data-management/environment/circular-economy',
      matchPattern: '/environment/circular-economy',
    },
    {
      value: 'chemicals',
      label: '화학물질',
      defaultPath: 'characteristic-data-management/environment/chemicals',
      matchPattern: '/environment/chemicals',
    },
    {
      value: 'etc-pollutants',
      label: '기타오염물질(폐기물)',
      defaultPath: 'characteristic-data-management/environment/etc-pollutants',
      matchPattern: '/environment/etc-pollutants',
    },
    {
      value: 'biodiversity',
      label: '생물다양성',
      defaultPath: 'characteristic-data-management/environment/biodiversity',
      matchPattern: '/environment/biodiversity',
    },
    {
      value: 'climate-change-financial-risk',
      label: '기후변화 재무위험',
      defaultPath:
        'characteristic-data-management/environment/climate-change-financial-risk',
      matchPattern: '/environment/climate-change-financial-risk',
    },
  ];

export function resolveCharacteristicEnvironmentTopicValue(
  pathname: string,
  items: CharacteristicEnvironmentTopicNavItem[] = CHARACTERISTIC_DATA_MANAGEMENT_ENVIRONMENT_TOPIC_NAV_ITEMS,
): string {
  let best: CharacteristicEnvironmentTopicNavItem | null = null;
  let bestLen = -1;
  for (const item of items) {
    if (!pathname.includes(item.matchPattern)) continue;
    if (item.matchPattern.length > bestLen) {
      bestLen = item.matchPattern.length;
      best = item;
    }
  }
  return best?.value ?? items[0]?.value ?? '';
}

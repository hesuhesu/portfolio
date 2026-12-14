/** 내 청력·보청기 라우트 */
export const MY_HEARING_PATHS = {
  hub: 'myhearing',
  claim: 'myhearing/claim',
  warranty: 'myhearing/warranty',
} as const;

export type MyHearingTab = 'hearing' | 'device' | 'report';

const MY_HEARING_TABS: MyHearingTab[] = ['hearing', 'device', 'report'];
const MY_HEARING_TAB_STORAGE_KEY = 'myhearing:activeTab';

function isMyHearingTab(value: string | null | undefined): value is MyHearingTab {
  return value != null && MY_HEARING_TABS.includes(value as MyHearingTab);
}

/** 마지막 선택 탭 — 하단 메뉴·뒤로가기 복원용 */
export function readStoredMyHearingTab(): MyHearingTab | null {
  try {
    const stored = sessionStorage.getItem(MY_HEARING_TAB_STORAGE_KEY);
    return isMyHearingTab(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function persistMyHearingTab(tab: MyHearingTab): void {
  try {
    sessionStorage.setItem(MY_HEARING_TAB_STORAGE_KEY, tab);
  } catch {
    // sessionStorage 비활성 환경 무시
  }
}

/** URL ?tab= → 저장 탭 → 기본 hearing */
export function resolveMyHearingTab(tabParam: string | null): MyHearingTab {
  if (isMyHearingTab(tabParam)) {
    return tabParam;
  }
  return readStoredMyHearingTab() ?? 'hearing';
}

/** 탭 지정 진입 — `?tab=device` 등 */
export function myHearingHubPath(tab?: MyHearingTab | null): string {
  const resolved = tab ?? readStoredMyHearingTab();
  if (!resolved || resolved === 'hearing') {
    return MY_HEARING_PATHS.hub;
  }
  return `${MY_HEARING_PATHS.hub}?tab=${resolved}`;
}

/** 보증 관리 상세 경로 */
export function myHearingWarrantyPath(customerHearingAidId: number | string): string {
  return `${MY_HEARING_PATHS.warranty}/${customerHearingAidId}`;
}

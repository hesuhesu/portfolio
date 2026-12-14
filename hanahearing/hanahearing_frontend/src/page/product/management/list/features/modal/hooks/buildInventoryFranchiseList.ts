/** 재고 센터 셀렉트용 가맹 항목 */
export type InventoryFranchiseItem = {
  franchiseId: number | string;
  centerName?: string | null;
  franchiseCode?: string | null;
};

const HQ_FRANCHISE_ID = 9999;

/** 직영점 구분 코드 (H / HH) */
export function isDirectManagedFranchiseCode(code?: string | null): boolean {
  return code === 'H' || code === 'HH';
}

/** 재고 조회 대상이 아닌 본부 가상 가맹 제외 */
export function isInventorySelectableFranchise(
  item: InventoryFranchiseItem,
): boolean {
  const id = Number(item.franchiseId);
  const name = String(item.centerName ?? '').trim();
  if (id === 0 || id === -1 || id === HQ_FRANCHISE_ID) return false;
  if (name === '본부') return false;
  return true;
}

/** 소속 가맹 중 직영(H/HH)이 하나라도 있으면 직영점 계정 */
export function isDirectStoreAccount(
  myFranchises: InventoryFranchiseItem[] | null | undefined,
): boolean {
  return (myFranchises ?? []).some((item) =>
    isDirectManagedFranchiseCode(item.franchiseCode),
  );
}

type BuildParams = {
  role?: string | null;
  /** GET /api/franchise 전체 */
  allFranchises: InventoryFranchiseItem[] | null | undefined;
  /** 유저 소속 가맹 (헤더와 동일 API) */
  myFranchises: InventoryFranchiseItem[] | null | undefined;
  /**
   * 소속 목록 미로딩 시 빈 배열 반환(가맹/직영의 전체 노출 방지).
   * 본부는 all만 있으면 됨.
   */
  myFranchisesReady?: boolean;
};

/**
 * 재고관리 센터 셀렉트 옵션.
 * - 본부(role 1): 전체 − 본부 가상 ID
 * - 직영 계정(role 2|3 + 소속에 H/HH): 전체 중 H/HH만
 * - 일반 가맹: 소속만
 */
export function buildInventoryFranchiseList({
  role,
  allFranchises,
  myFranchises,
  myFranchisesReady = true,
}: BuildParams): InventoryFranchiseItem[] {
  const all = (allFranchises ?? []).filter(isInventorySelectableFranchise);

  if (role === '1') {
    return all;
  }

  // 가맹/직영: 소속 로딩 전에는 전체 노출하지 않음
  if (!myFranchisesReady) {
    return [];
  }

  const my = (myFranchises ?? []).filter(isInventorySelectableFranchise);
  const isFranchiseStaff = role === '2' || role === '3';

  if (isFranchiseStaff && isDirectStoreAccount(my)) {
    return all.filter((item) =>
      isDirectManagedFranchiseCode(item.franchiseCode),
    );
  }

  // 일반 가맹(및 그 외): 소속만
  return my;
}

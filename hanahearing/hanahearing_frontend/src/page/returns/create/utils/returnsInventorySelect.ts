import { InventoryElementType } from '../../../product/management/interface/inventory';

const HEARING_AID_CATEGORY_ID = 1;

/** 재고 목록 항목에 시리얼 번호가 있는지 */
export function inventoryHasSerialNumber(item: InventoryElementType): boolean {
  return !!item.serialNumber?.trim();
}

/** 보청기 재고 여부 (시리얼 필수 판정용) */
export function isHearingAidInventoryCandidate(
  item: InventoryElementType,
): boolean {
  if (item.productCategoryId === HEARING_AID_CATEGORY_ID) {
    return true;
  }
  if (item.productCategoryName === '보청기') {
    return true;
  }
  return !!item.hearingAidType?.trim();
}

/** 재고 다중 선택 시 선검증 — 문제 있으면 안내 문구 반환 */
export function getReturnsInventorySelectionError(
  dataList: InventoryElementType[],
): string | null {
  // 보청기만 시리얼 필수. 보청기 외(액세서리·배터리 등)는 시리얼 없이 반품 가능
  if (
    dataList.some(
      (item) =>
        isHearingAidInventoryCandidate(item) && !inventoryHasSerialNumber(item),
    )
  ) {
    return '시리얼 번호가 없는 보청기 재고는 반품 등록할 수 없습니다.';
  }

  return null;
}

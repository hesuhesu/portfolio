import type { InventoryElementType } from '../../page/product/management/interface/inventory';

/** 재고관리에서 고객 상세 판매/T 폼으로 넘길 선택 재고 — sessionStorage 키 */
export const INVENTORY_REGISTER_INTENT_STORAGE_KEY =
  'hanahearing.inventoryRegisterIntent.v1';

export type InventoryRegisterMode = 'sale' | 'experience';

export type InventoryRegisterIntentPayload = {
  mode: InventoryRegisterMode;
  items: InventoryElementType[];
};

/** 고객 상세 진입 직전 저장 */
export function setInventoryRegisterIntent(
  payload: InventoryRegisterIntentPayload,
): void {
  try {
    sessionStorage.setItem(
      INVENTORY_REGISTER_INTENT_STORAGE_KEY,
      JSON.stringify(payload),
    );
  } catch {
    // 저장 실패 시 상세에서 수동 입력만 가능
  }
}

/** 한 번 읽고 즉시 제거 (중복 적용 방지) */
export function consumeInventoryRegisterIntent(): InventoryRegisterIntentPayload | null {
  try {
    const raw = sessionStorage.getItem(INVENTORY_REGISTER_INTENT_STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(INVENTORY_REGISTER_INTENT_STORAGE_KEY);
    const parsed = JSON.parse(raw) as InventoryRegisterIntentPayload;
    if (
      !parsed ||
      (parsed.mode !== 'sale' && parsed.mode !== 'experience') ||
      !Array.isArray(parsed.items) ||
      parsed.items.length === 0
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

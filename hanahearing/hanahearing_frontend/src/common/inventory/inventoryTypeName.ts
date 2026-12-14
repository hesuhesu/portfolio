/** InventoryTypeEnum.getDescriptionSafe와 같은 재고 구분 표시명 */
const INVENTORY_TYPE_NAME: Record<string, string> = {
  '1': '일반',
  '2': '체험용',
  '3': '상담용',
  '4': '대여용',
};

/** 재고 구분 코드의 표시명. 알 수 없으면 빈 문자열 */
export const inventoryTypeNameOf = (type?: string | null): string =>
  (type && INVENTORY_TYPE_NAME[type]) || '';

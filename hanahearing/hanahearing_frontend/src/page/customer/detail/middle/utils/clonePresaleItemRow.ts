/**
 * 선결제(재고없음) 품목 행 복사.
 * 상세 PK는 제거해 저장 시 신규 insert 되도록 한다.
 */
export function clonePresaleItemRow<
  T extends {
    inventoryId?: number | null;
    saleDetailId?: number;
    experienceDetailId?: number;
  },
>(row: T): T | null {
  if (row.inventoryId != null) {
    return null;
  }
  return {
    ...row,
    saleDetailId: undefined,
    experienceDetailId: undefined,
  };
}

/** 체험 모드 자재/구매 요청 — 합계 금액 = 단가 × 수량 (신규 품목 제외) */

export const parseExperienceMoney = (v: unknown): number => {
  if (v == null) return 0;
  const s = String(v).replace(/,/g, '').trim();
  if (s === '' || s === '신규') return 0;
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
};

export const isExperienceNewProductType = (materialTypeId?: number | string | null): boolean =>
  Number(materialTypeId) === 3;

/** 자재요청 행 합계(원) — 신규(materialTypeId 3)은 0 */
export const materialRequestLineTotal = (row: {
  materialTypeId?: number | string | null;
  unitPrice?: string | number | null;
  quantity?: number | string | null;
}): number => {
  if (isExperienceNewProductType(row.materialTypeId)) return 0;
  const u = parseExperienceMoney(row.unitPrice);
  const q = Number(row.quantity ?? 0);
  if (!Number.isFinite(q) || q <= 0) return 0;
  return Math.round(u * q);
};

/** 구매요청 행 합계(원) — 신규는 0 */
export const purchaseLineTotal = (row: {
  materialTypeId?: number | string | null;
  unitPrice?: string | number | null;
  quantity?: number | string | null;
}): number => {
  if (isExperienceNewProductType(row.materialTypeId)) return 0;
  const u = parseExperienceMoney(row.unitPrice);
  const q = Number(row.quantity ?? 0);
  if (!Number.isFinite(q) || q <= 0) return 0;
  return Math.round(u * q);
};

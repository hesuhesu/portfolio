import type { GetManagerDashboardMemberSiteIdForm } from '../../../../interface/dashboard';
import {
  isExperienceOverlapSuspectStatus,
} from '../../../../common/experience/experienceRequestAlign';
import {
  materialRequestLineTotal,
  parseExperienceMoney,
  purchaseLineTotal,
} from '../../../../common/experience/experienceRequestAmount';
import {
  computeExperienceMaterialCatalogTotalPrice,
  forceReseedMaterialRegisterExperienceDemo,
  getMaterialById,
  getMaterialInitialQtyById,
  listExperienceMaterialsForSearch,
  seedMaterialRegisterExperienceIfEmpty,
} from '../../experience-material-register/_local/materialRegisterExperienceStore';
import { EXPERIENCE_DEMO_SITE_ID } from '../../experience-worksite-management/_local/worksiteLocalStore';
import {
  getMaterialRequestRowsForSite,
  seedMaterialRequestExperienceIfEmpty,
} from '../../experience-material-request/_local/materialRequestExperienceStore';
import {
  getPurchaseRowsForSite,
  seedPurchaseExperienceIfEmpty,
} from '../../experience-purchase-request/_local/purchaseExperienceStore';
import { readBundle } from '../../experience-worksite-management/_local/worksiteLocalStore';

export type ExperienceCategorySpendRow = {
  category1: string;
  /** 차트 series — 누적 지급 수량(운영 getOverPaymentPerCategory와 동일) */
  totalPaymentCount: number;
  /** 차트 series — 해당 품목 초기수량 합 */
  totalInitialQty: number;
};

/**
 * 자재 금액 합계(대시보드) — 운영 getTotalMaterialDataPrice 와 동일.
 * initial_qty × unit_price 합(요청·지급으로 totalQty가 바뀌어도 이 카드는 변하지 않음).
 */
export const deriveMaterialCatalogInventoryValue = (siteId: number): number =>
  computeExperienceMaterialCatalogTotalPrice(siteId);

/**
 * 과지급 품목/금액 — 운영 Material.xml#getOverPaymentOverview 와 동일:
 * 지급완료(자재 status=2, 구매 status=3) used/quantity 합이 initial_qty 초과 시
 * 금액 = 지급합계 - (initial_qty × unit_price)
 */
export const deriveOverpaymentOverviewForSite = (siteId: number): {
  overPaymentCount: number;
  overPaymentAmount: number;
} => {
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  const mat = getMaterialRequestRowsForSite(dataSiteId);
  const pur = getPurchaseRowsForSite(dataSiteId);
  const byMaterial = new Map<number, { sumUsed: number; sumPrice: number }>();

  const addUsage = (materialId: number, usedQty: number, linePrice: number) => {
    if (!materialId || usedQty <= 0) return;
    const prev = byMaterial.get(materialId) ?? { sumUsed: 0, sumPrice: 0 };
    byMaterial.set(materialId, {
      sumUsed: prev.sumUsed + usedQty,
      sumPrice: prev.sumPrice + linePrice,
    });
  };

  for (const r of mat) {
    if (String(r.status).trim() !== '지급완료') continue;
    addUsage(
      Number(r.materialId),
      Number(r.usedQuantity ?? 0),
      materialRequestLineTotal(r),
    );
  }
  for (const r of pur) {
    if (String(r.status).trim() !== '지급완료') continue;
    addUsage(Number(r.materialId), Number(r.quantity ?? 0), purchaseLineTotal(r));
  }

  let overPaymentCount = 0;
  let overPaymentAmount = 0;
  for (const [materialId, agg] of byMaterial) {
    const init = getMaterialInitialQtyById(materialId);
    if (!init || agg.sumUsed <= init) continue;
    overPaymentCount += 1;
    const matRow = getMaterialById(materialId);
    const initialValue = init * parseExperienceMoney(matRow?.unitPrice);
    overPaymentAmount += Math.max(0, agg.sumPrice - initialValue);
  }
  return { overPaymentCount, overPaymentAmount };
};

/** 지급 완료 금액 — 운영 getTotalMaterialRequestPaymentAmount + getTotalPurchaseRequestPaymentAmount */
export const deriveCompletedPaymentAmountForSite = (siteId: number): number => {
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  const mat = getMaterialRequestRowsForSite(dataSiteId);
  const pur = getPurchaseRowsForSite(dataSiteId);
  let sum = 0;
  for (const r of mat) {
    if (String(r.status).trim() !== '지급완료') continue;
    const fromAmount = parseExperienceMoney(r.price);
    sum += fromAmount > 0 ? fromAmount : materialRequestLineTotal(r);
  }
  for (const r of pur) {
    if (String(r.status).trim() !== '지급완료') continue;
    const fromAmount = parseExperienceMoney(r.amount);
    sum += fromAmount > 0 ? fromAmount : purchaseLineTotal(r);
  }
  return sum;
};

/**
 * 중복 요청 의심(체험) — 운영 API와 동일하게 계산:
 * - 자재요청/구매요청에서 status=4 또는 5에 해당(운영: 취소/반려)
 * - last_history_date >= request_date - 7 DAY
 * - 건수 SUM(1), 금액 SUM(amount)
 */
export const deriveOverlapSuspectOverviewForSite = (siteId: number): {
  overlapCount: number;
  overlapAmount: number;
} => {
  const mat = getMaterialRequestRowsForSite(siteId);
  const pur = getPurchaseRowsForSite(siteId);
  const parseDate = (v: unknown): Date | null => {
    const s = String(v ?? '').trim();
    if (!s) return null;
    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) return d;
    // "YYYY-MM-DD" 같은 경우 보정
    const d2 = new Date(`${s}T00:00:00.000Z`);
    return Number.isNaN(d2.getTime()) ? null : d2;
  };

  const isApiOverlapStatus = isExperienceOverlapSuspectStatus;

  const inApiWindow = (requestDate: unknown, lastHistoryDate: unknown) => {
    const req = parseDate(requestDate);
    const last = parseDate(lastHistoryDate);
    if (!req || !last) return false;
    const min = new Date(req.getTime());
    min.setDate(min.getDate() - 7);
    return last.getTime() >= min.getTime();
  };

  let overlapCount = 0;
  let overlapAmount = 0;

  for (const r of mat) {
    if (!isApiOverlapStatus((r as any).status)) continue;
    if (!inApiWindow((r as any).requestDate, (r as any).lastHistoryDate)) continue;
    overlapCount += 1;
    const amt = parseExperienceMoney((r as any).price);
    overlapAmount += amt > 0 ? amt : materialRequestLineTotal(r);
  }
  for (const r of pur) {
    if (!isApiOverlapStatus((r as any).status)) continue;
    if (!inApiWindow((r as any).requestDate, (r as any).lastHistoryDate)) continue;
    overlapCount += 1;
    const amt = parseExperienceMoney((r as any).amount);
    overlapAmount += amt > 0 ? amt : purchaseLineTotal(r);
  }

  return { overlapCount, overlapAmount };
};

/**
 * 누적 요청 건수 — 운영 getTotalMaterialRequest + getTotalPurchaseRequest 와 동일
 * (현장별 전체 요청 건수, 상태·취소 여부 무관)
 */
export const deriveTotalRequestCountForSite = (siteId: number): number => {
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return (
    getMaterialRequestRowsForSite(dataSiteId).length +
    getPurchaseRowsForSite(dataSiteId).length
  );
};

/** @deprecated deriveTotalRequestCountForSite 사용 */
export const deriveNonCancelledRequestCount = deriveTotalRequestCountForSite;

/** 체험 요청·자재 LS는 데모 현장 ID로만 저장됨 */
export const experienceDashboardDataSiteId = (_siteId?: number | null) =>
  EXPERIENCE_DEMO_SITE_ID;

const buildCatalogInitialQtyMap = (siteId: number): Map<number, number> => {
  const map = new Map<number, number>();
  for (const m of listExperienceMaterialsForSearch(siteId)) {
    const id = Number(m.materialId);
    if (!id) continue;
    map.set(id, Number(m.initialQty ?? 0));
  }
  return map;
};

export const hasExperienceCompletedPayments = (siteId: number): boolean => {
  seedMaterialRegisterExperienceIfEmpty();
  seedMaterialRequestExperienceIfEmpty();
  seedPurchaseExperienceIfEmpty();
  const mat = getMaterialRequestRowsForSite(siteId);
  const pur = getPurchaseRowsForSite(siteId);
  const done = (s: string) => String(s).trim() === '지급완료';
  return mat.some((r) => done(r.status)) || pur.some((r) => done(r.status));
};

/**
 * 운영 MaterialMapper.getOverPaymentPerCategory 와 동일:
 * - 지급완료(자재요청 status=2, 구매요청 status=3)의 사용 수량 합산
 * - material.initial_qty 보다 누적 지급 수량이 큰 품목만
 * - category1별로 누적지급 수량 / 초기수량 집계
 */
export const deriveOverpaymentCategoryBuckets = (siteId: number): ExperienceCategorySpendRow[] => {
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  seedMaterialRegisterExperienceIfEmpty();
  seedMaterialRequestExperienceIfEmpty();
  seedPurchaseExperienceIfEmpty();

  const mat = getMaterialRequestRowsForSite(dataSiteId);
  const pur = getPurchaseRowsForSite(dataSiteId);

  const byMaterial = new Map<number, { category1: string; sumUsed: number }>();

  const addUsage = (materialId: number, category1: string, usedQty: number) => {
    if (!materialId || usedQty <= 0) return;
    const prev = byMaterial.get(materialId);
    if (prev) {
      prev.sumUsed += usedQty;
    } else {
      byMaterial.set(materialId, {
        category1: (category1 ?? '').trim(),
        sumUsed: usedQty,
      });
    }
  };

  for (const r of mat) {
    if (String(r.status).trim() !== '지급완료') continue;
    addUsage(Number(r.materialId), r.category1, Number(r.usedQuantity ?? 0));
  }
  for (const r of pur) {
    if (String(r.status).trim() !== '지급완료') continue;
    addUsage(Number(r.materialId), r.category1, Number(r.quantity ?? 0));
  }

  let catalogMap = buildCatalogInitialQtyMap(dataSiteId);
  const needsCatalogRepair = [...byMaterial.keys()].some((id) => {
    const qty = catalogMap.get(id) ?? 0;
    return qty <= 0;
  });
  if (needsCatalogRepair && byMaterial.size > 0) {
    forceReseedMaterialRegisterExperienceDemo();
    catalogMap = buildCatalogInitialQtyMap(dataSiteId);
  }

  const byCategory = new Map<string, { pay: number; init: number }>();

  for (const [materialId, { category1, sumUsed }] of byMaterial.entries()) {
    const initialQty =
      catalogMap.get(materialId) ?? getMaterialInitialQtyById(materialId);
    if (!initialQty || initialQty >= sumUsed) continue;

    const key = (category1 && String(category1).trim()) || '-';
    const prev = byCategory.get(key) ?? { pay: 0, init: 0 };
    byCategory.set(key, {
      pay: prev.pay + sumUsed,
      init: prev.init + initialQty,
    });
  }

  return [...byCategory.entries()]
    .map(([category1, v]) => ({
      category1,
      totalPaymentCount: v.pay,
      totalInitialQty: v.init,
    }))
    .filter((row) => row.totalPaymentCount > row.totalInitialQty)
    .sort((a, b) => b.totalPaymentCount - a.totalPaymentCount)
    .slice(0, 11);
};

/** 단일 월 스파이크용 — 카드 수치와 동일 값을 「이번 달」에만 반영 */
export const fillCurrentMonthOnly = (value: number): number[] => {
  const data = Array(12).fill(0);
  const m = Math.min(11, Math.max(0, new Date().getMonth()));
  data[m] = value;
  return data;
};

const APPROVED = '2';

/**
 * 현장 관리 멤버 LS(`cmos_exp_worksite_v1`)와 동일 인원 기준으로 멤버 현황 카드 집계.
 * status: 1 대기 → waitingCount, 3 거절 → returnedCount, 승인(2)만 권한별 역할 카운트.
 */
export const deriveExperienceMemberOverviewFromWorksite = (
  siteId: number,
): Pick<
  GetManagerDashboardMemberSiteIdForm,
  | 'level3UserCount'
  | 'level4UserCount'
  | 'level5UserCount'
  | 'teamCount'
  | 'waitingCount'
  | 'returnedCount'
> => {
  const bundle = readBundle();
  const sid = String(siteId);
  const block = bundle.membersBySite[sid] ?? { list: [], totalCount: 0 };
  const list = block.list ?? [];

  let level3UserCount = 0;
  let level4UserCount = 0;
  let level5UserCount = 0;
  let waitingCount = 0;
  let returnedCount = 0;

  const approvedTeamIds = new Set<number>();

  for (const m of list) {
    const st = String(m.status ?? '').trim();
    if (st === '1') waitingCount += 1;
    else if (st === '3') returnedCount += 1;

    if (st !== APPROVED) continue;

    const role = String(m.role ?? '').trim();
    if (role === '3') level3UserCount += 1;
    else if (role === '4') level4UserCount += 1;
    else if (role === '5') level5UserCount += 1;

    if (Number(m.teamId) > 0) approvedTeamIds.add(Number(m.teamId));
  }

  const teams = bundle.teamsBySite[sid] ?? [];
  const teamCount =
    teams.length > 0 ? teams.length : approvedTeamIds.size;

  return {
    level3UserCount,
    level4UserCount,
    level5UserCount,
    teamCount,
    waitingCount,
    returnedCount,
  };
};

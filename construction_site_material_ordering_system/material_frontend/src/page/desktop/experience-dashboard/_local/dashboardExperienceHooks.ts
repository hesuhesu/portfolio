import { useMemo, useSyncExternalStore } from 'react';
import { getMaterialRequestRowsForSite } from '../../experience-material-request/_local/materialRequestExperienceStore';
import { getPurchaseRowsForSite } from '../../experience-purchase-request/_local/purchaseExperienceStore';
import {
  deriveCompletedPaymentAmountForSite,
  deriveExperienceMemberOverviewFromWorksite,
  deriveMaterialCatalogInventoryValue,
  deriveTotalRequestCountForSite,
  deriveOverlapSuspectOverviewForSite,
  deriveOverpaymentOverviewForSite,
  deriveOverpaymentCategoryBuckets,
  experienceDashboardDataSiteId,
  fillCurrentMonthOnly,
  hasExperienceCompletedPayments,
} from './experienceDashboardDerived';
import type {
  GetAdminDashboardTotalPaymentForm,
  GetAdminDashboardTotalRequestForm,
  GetAdminDashboardUsageForm,
} from '../../../../interface/dashboard';
import type {
  GetManagerDashboardMaterialDataTotalPriceSiteIdForm,
  GetManagerDashboardMaterialOverPaymentSiteIdForm,
  GetManagerDashboardMaterialRequestOverviewSiteIdForm,
  GetManagerDashboardMemberSiteIdForm,
  GetManagerDashboardOverlapSiteIdForm,
  GetManagerDashboardTotalPaymentSiteIdForm,
  GetManagerDashboardTotalRequestSiteIdForm,
} from '../../../../interface/dashboard';
import { getExpDashboardVersion, subscribeExpDashboard } from './expDashboardSync';

const KEY = 'cmos_exp_dashboard_v1';

type Stored = {
  admin?: {
    usage?: Partial<GetAdminDashboardUsageForm>;
    totalRequest?: Partial<GetAdminDashboardTotalRequestForm>;
    totalPayment?: Partial<GetAdminDashboardTotalPaymentForm>;
  };
  manager?: Record<
    string,
    {
      overview?: Partial<GetManagerDashboardMaterialRequestOverviewSiteIdForm> &
        Record<string, number>;
      member?: Partial<GetManagerDashboardMemberSiteIdForm> & Record<string, number>;
      overlap?: Partial<GetManagerDashboardOverlapSiteIdForm> & Record<string, number>;
      materialPrice?: Partial<GetManagerDashboardMaterialDataTotalPriceSiteIdForm> &
        Record<string, number>;
      totalRequest?: Partial<GetManagerDashboardTotalRequestSiteIdForm> & Record<string, number>;
      totalPayment?: Partial<GetManagerDashboardTotalPaymentSiteIdForm> & Record<string, number>;
      overPayment?: Partial<GetManagerDashboardMaterialOverPaymentSiteIdForm> & Record<string, number>[];
    }
  >;
};

const read = (): Stored => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}') as Stored;
  } catch {
    return {};
  }
};

const merge = <T extends object>(base: T, patch?: Partial<T>): T => ({ ...base, ...(patch ?? {}) });

const adminUsageBase: GetAdminDashboardUsageForm = {
  usageCompanyCount: 0,
  activeSiteCount: 0,
  waitingInquiryCount: 0,
  yesterdayWaitingInquiryCount: 0,
  waitingCompanyCount: 0,
  yesterdayWaitingCompanyCount: 0,
  usageMemberCount: 0,
};

const adminTotalReqBase: GetAdminDashboardTotalRequestForm & { theDayBeforeYesterdayTotalRequest?: number } = {
  yesterdayTotalRequest: 0,
  todayTotalRequest: 0,
  theDayBeforeYesterdayTotalRequest: 0,
};

const adminTotalPayBase: GetAdminDashboardTotalPaymentForm & {
  theDayBeforeYesterdayTotalPaymentAmount?: number;
} = {
  todayTotalPaymentAmount: 0,
  yesterdayTotalPaymentAmount: 0,
  theDayBeforeYesterdayTotalPaymentAmount: 0,
};

const overviewBase: GetManagerDashboardMaterialRequestOverviewSiteIdForm & Record<string, number> = {
  materialRequestCount: 0,
  purchaseRequestCount: 0,
  returnedCount: 0,
  paymentCount: 0,
  orderedCount: 0,
  cancelCount: 0,
  yesterdayMaterialRequestCount: 0,
  yesterdayPurchaseRequestCount: 0,
  yesterdayReturnedCount: 0,
  yesterdayOrderedCount: 0,
  yesterdayCancelCount: 0,
  yesterdayPaymentCount: 0,
};

const memberBase: GetManagerDashboardMemberSiteIdForm & Record<string, number> = {
  level3UserCount: 0,
  level4UserCount: 0,
  level5UserCount: 0,
  teamCount: 0,
  waitingCount: 0,
  returnedCount: 0,
  yesterdayLevel3UserCount: 0,
  yesterdayLevel4UserCount: 0,
  yesterdayLevel5UserCount: 0,
  yesterdayTeamCount: 0,
  yesterdayWaitingCount: 0,
  yesterdayReturnedCount: 0,
};

const overlapBase: GetManagerDashboardOverlapSiteIdForm & Record<string, number> = {
  todayOverlapRequestCount: 0,
  yesterdayOverlapRequestCount: 0,
  todayOverlapRequestAmount: 0,
  yesterdayOverlapRequestAmount: 0,
  theDayBeforeYesterdayOverlapRequestCount: 0,
  theDayBeforeYesterdayOverlapRequestAmount: 0,
};

const materialPriceBase: GetManagerDashboardMaterialDataTotalPriceSiteIdForm & Record<string, number> = {
  todayMaterialDataPrice: 0,
  yesterdayMaterialDataPrice: 0,
  theDayBeforeYesterdayMaterialDataPrice: 0,
};

const mgrTotalReqBase: GetManagerDashboardTotalRequestSiteIdForm & Record<string, number> = {
  yesterdayTotalRequest: 0,
  todayTotalRequest: 0,
  theDayBeforeYesterdayTotalRequest: 0,
};

const mgrTotalPayBase: GetManagerDashboardTotalPaymentSiteIdForm & Record<string, number> = {
  todayTotalPaymentAmount: 0,
  yesterdayTotalPaymentAmount: 0,
  theDayBeforeYesterdayTotalPaymentAmount: 0,
};

const overPayRow: GetManagerDashboardMaterialOverPaymentSiteIdForm & Record<string, number> = {
  todayOverPaymentCount: 0,
  yesterdayPaymentCount: 0,
  todayOverPaymentAmount: 0,
  yesterdayOverPaymentAmount: 0,
  yesterdayOverPaymentCount: 0,
  theDayBeforeYesterdayOverPaymentCount: 0,
  theDayBeforeYesterdayOverPaymentAmount: 0,
};

const mgr = (siteId: number | null) => (siteId ? read().manager?.[String(siteId)] : undefined);

const countByStatus = (rows: { status: string }[], status: string) =>
  rows.filter((r) => String(r.status).trim() === status).length;

/** 자재요청·구매요청 localStorage와 대시보드 카드 건수를 동기화 */
const overviewFromExperienceStores = (siteId: number) => {
  const sid = experienceDashboardDataSiteId(siteId);
  const mat = getMaterialRequestRowsForSite(sid);
  const pur = getPurchaseRowsForSite(sid);
  return {
    // "지급요청/구매요청 건수"는 상태와 무관한 전체 목록 기준 (실데이터 카드와 동일)
    materialRequestCount: mat.length,
    purchaseRequestCount: pur.length,
    returnedCount: countByStatus(mat, '반려') + countByStatus(pur, '반려'),
    paymentCount: countByStatus(mat, '지급완료') + countByStatus(pur, '지급완료'),
    orderedCount: countByStatus(pur, '발주완료'),
    // 운영/DB는 "취소"로 내려오는 케이스가 있어 둘 다 카운트
    cancelCount:
      countByStatus(mat, '요청취소') +
      countByStatus(pur, '요청취소') +
      countByStatus(mat, '취소') +
      countByStatus(pur, '취소'),
  };
};

const useExpDashTick = () =>
  useSyncExternalStore(subscribeExpDashboard, getExpDashboardVersion, getExpDashboardVersion);

export const useExperienceGetAdminDashboardUsage = () => {
  const tick = useExpDashTick();
  return useMemo(
    () => merge(adminUsageBase, read().admin?.usage),
    [tick],
  );
};

export const useExperienceGetAdminDashboardTotalRequest = () => {
  const tick = useExpDashTick();
  return useMemo(
    () => merge(adminTotalReqBase, read().admin?.totalRequest),
    [tick],
  );
};

export const useExperienceGetAdminDashboardTotalPayment = () => {
  const tick = useExpDashTick();
  return useMemo(
    () => merge(adminTotalPayBase, read().admin?.totalPayment),
    [tick],
  );
};

/** 통합관리자 상단 카드(read().admin.usage)와 동일 출처를 월별 차트 한 열에 반영 */
export const useExperienceAdminMemberChartSeries = () => {
  const tick = useExpDashTick();
  return useMemo(() => {
    const usage = read().admin?.usage ?? {};
    const active = Number(usage.usageMemberCount ?? 0);
    const lineVal = Math.max(
      1,
      Number(usage.waitingCompanyCount ?? 0) + Number(usage.waitingInquiryCount ?? 0),
    );
    return {
      activeBar: fillCurrentMonthOnly(active),
      newLine: fillCurrentMonthOnly(lineVal),
    };
  }, [tick]);
};

/** 통합관리자 하단 카드(totalRequest/totalPayment)와 동일 수치를 월별 차트 한 열에 반영 */
export const useExperienceAdminHandlingChartSeries = () => {
  const tick = useExpDashTick();
  return useMemo(() => {
    const tr = read().admin?.totalRequest ?? {};
    const tp = read().admin?.totalPayment ?? {};
    const pay =
      Number(tp.yesterdayTotalPaymentAmount ?? 0) ||
      Number(tp.todayTotalPaymentAmount ?? 0);
    const req =
      Number(tr.yesterdayTotalRequest ?? 0) ||
      Number(tr.todayTotalRequest ?? 0);
    return {
      paymentBar: fillCurrentMonthOnly(pay),
      requestLine: fillCurrentMonthOnly(req),
    };
  }, [tick]);
};

/** 책임관리자 이하 — 자재요청·구매요청 LS와 하단 카드와 동일한 합계를 차트 한 열에 표시 */
export const useExperienceManagerHandlingChartSeries = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const pay = deriveCompletedPaymentAmountForSite(dataSiteId);
    const req = deriveTotalRequestCountForSite(dataSiteId);
    return {
      paymentBar: fillCurrentMonthOnly(pay),
      requestLine: fillCurrentMonthOnly(req),
    };
  }, [tick, dataSiteId]);
};

export const useExperienceOverpaymentCategoryBuckets = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(
    () => deriveOverpaymentCategoryBuckets(dataSiteId),
    [tick, dataSiteId],
  );
};

export const useExperienceHasCompletedPayments = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(
    () => hasExperienceCompletedPayments(dataSiteId),
    [tick, dataSiteId],
  );
};

export const useExperienceGetManagerDashboardMaterialRequestOverviewSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const live = overviewFromExperienceStores(dataSiteId);
    const stored = mgr(dataSiteId)?.overview ?? {};
    return merge(merge(overviewBase, stored), {
      ...live,
      yesterdayMaterialRequestCount:
        stored.yesterdayMaterialRequestCount ?? live.materialRequestCount,
      yesterdayPurchaseRequestCount:
        stored.yesterdayPurchaseRequestCount ?? live.purchaseRequestCount,
      yesterdayReturnedCount: stored.yesterdayReturnedCount ?? live.returnedCount,
      yesterdayOrderedCount: stored.yesterdayOrderedCount ?? live.orderedCount,
      yesterdayCancelCount: stored.yesterdayCancelCount ?? live.cancelCount,
      yesterdayPaymentCount: stored.yesterdayPaymentCount ?? live.paymentCount,
    });
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardMemberSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const stored = mgr(dataSiteId)?.member ?? {};
    const live = deriveExperienceMemberOverviewFromWorksite(dataSiteId);
    const merged = merge(memberBase, stored);
    return {
      ...merged,
      ...live,
      yesterdayLevel3UserCount:
        stored.yesterdayLevel3UserCount ?? live.level3UserCount,
      yesterdayLevel4UserCount:
        stored.yesterdayLevel4UserCount ?? live.level4UserCount,
      yesterdayLevel5UserCount:
        stored.yesterdayLevel5UserCount ?? live.level5UserCount,
      yesterdayTeamCount: stored.yesterdayTeamCount ?? live.teamCount,
      yesterdayWaitingCount:
        stored.yesterdayWaitingCount ?? live.waitingCount,
      yesterdayReturnedCount:
        stored.yesterdayReturnedCount ?? live.returnedCount,
    };
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardOverlapSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const merged = merge(overlapBase, mgr(dataSiteId)?.overlap);
    const live = deriveOverlapSuspectOverviewForSite(dataSiteId);
    return {
      ...merged,
      yesterdayOverlapRequestCount: live.overlapCount,
      yesterdayOverlapRequestAmount: live.overlapAmount,
    };
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardMaterialDataTotalPriceSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const merged = merge(materialPriceBase, mgr(dataSiteId)?.materialPrice);
    const live = deriveMaterialCatalogInventoryValue(dataSiteId);
    return {
      ...merged,
      todayMaterialDataPrice: live,
      yesterdayMaterialDataPrice: live,
    };
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardTotalRequestSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const merged = merge(mgrTotalReqBase, mgr(dataSiteId)?.totalRequest);
    const liveCount = deriveTotalRequestCountForSite(dataSiteId);
    return {
      ...merged,
      yesterdayTotalRequest: liveCount,
    };
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardTotalPaymentSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const merged = merge(mgrTotalPayBase, mgr(dataSiteId)?.totalPayment);
    const livePay = deriveCompletedPaymentAmountForSite(dataSiteId);
    return {
      ...merged,
      yesterdayTotalPaymentAmount: livePay,
    };
  }, [tick, dataSiteId]);
};

export const useExperienceGetManagerDashboardMaterialOverPaymentSiteId = (siteId: number | null) => {
  const tick = useExpDashTick();
  const dataSiteId = experienceDashboardDataSiteId(siteId);
  return useMemo(() => {
    const row = mgr(dataSiteId)?.overPayment?.[0];
    const merged = merge(overPayRow, row);
    const live = deriveOverpaymentOverviewForSite(dataSiteId);
    return [
      {
        ...merged,
        yesterdayOverPaymentCount: live.overPaymentCount,
        yesterdayOverPaymentAmount: live.overPaymentAmount,
      },
    ];
  }, [tick, dataSiteId]);
};

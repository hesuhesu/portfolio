/** 내 보청기 탭 — 보청기 카드 */
export interface HearingAidDeviceCard {
  customerHearingAidId: number;
  side: string;
  sideLabel: string;
  productDisplayName: string;
  typeLabel: string;
  purchaseDate: string | null;
  franchiseName: string | null;
  warrantyExpiresAt: string | null;
  warrantyDaysUntil: number | null;
  repairCount: number;
  latestRepairDate: string | null;
  /** 판매 ID — insurance_document.sale_id 와 매칭(체험-only 등은 null) */
  saleId: number | null;
  hasPurchaseContract: boolean;
  hasDeliveryCertificate: boolean;
}

/** 급여 현황 요약 */
export interface SubsidySummary {
  activeClaimStep: number | null;
  statusLabel: string | null;
  receivedAmount: number | null;
  reapplyEligibleDate: string | null;
  reapplyDaysUntil: number | null;
}

export interface GetMyHearingDevicesResponse {
  devices: HearingAidDeviceCard[];
  subsidySummary: SubsidySummary | null;
}

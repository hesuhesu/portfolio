import type { HearingAidDeviceCard } from './myHearingDevices';

/** 보증 관리 상세 — 수리 / AS 이력 1건 */
export interface MyHearingWarrantyRepairItem {
  repairId: number;
  title: string;
  franchiseName: string | null;
  repairDate: string | null;
  paymentLabel: string;
}

/** 보증 관리 상세 응답 */
export interface GetMyHearingWarrantyDetailResponse {
  device: HearingAidDeviceCard | null;
  repairs: MyHearingWarrantyRepairItem[];
}

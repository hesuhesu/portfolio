import { baseApi } from '@/common/utils/axiosConfig';

export interface GetHomeSummaryResponse {
  nextReserveAt: string | null;
  daysUntil: number | null;
  reservePurposeLabel: string | null;
  documentCount: number;
}

export interface GetHomeHearingAidSummaryResponse {
  warrantyExpiringProductName: string | null;
  warrantyExpiringDaysUntil: number | null;
  warrantyExpiringDate: string | null;
  benefitReapplyEligibleDate: string | null;
  benefitReapplyDaysUntil: number | null;
}

/** 홈 요약 — 다음 예약·문서함 건수 */
export async function getHomeSummaryApi(): Promise<GetHomeSummaryResponse> {
  const res = await baseApi.get<GetHomeSummaryResponse>('api/home/summary');
  return res.data;
}

/** 홈 보청기 아코디언 — 첫 보유 보청기 보증 만료 예정·급여 재신청 */
export async function getHomeHearingAidSummaryApi(): Promise<GetHomeHearingAidSummaryResponse> {
  const res = await baseApi.get<GetHomeHearingAidSummaryResponse>(
    'api/home/hearing-aid-summary',
  );
  return res.data;
}

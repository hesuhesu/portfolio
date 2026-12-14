import { baseApi } from '@/common/utils/axiosConfig';
import type { Audiogram } from '@/page/myhearing/features/interface/audiogram';
import type { GetMyHearingDevicesResponse } from '@/page/myhearing/interface/myHearingDevices';
import type { GetMyHearingClaimResponse } from '@/page/myhearing/interface/claimManage';
import type { GetMyHearingWarrantyDetailResponse } from '@/page/myhearing/interface/myHearingWarranty';
import { normalizeAudiogram } from '@/page/myhearing/utils/normalizeAudiogram';
import type { MonthlyReportResponse } from '@/page/myhearing/interface/monthlyReport';
import type { DynamicStatResponse } from '@/page/myhearing/interface/monthlyReport';
import type { SpeechUnderstandingApiResponse } from '@/page/myhearing/utils/emaSpeechMetrics';

/** PC GET /api/customer/{customerId}/audiogram/default — 모바일 JWT 기준 */
export async function getAudiogramDefaultApi(): Promise<Audiogram | null> {
  const res = await baseApi.get<Audiogram | Record<string, unknown>>(
    'api/myhearing/audiogram/default',
  );
  return normalizeAudiogram(res.data);
}

/** 청취기록(EMA) 기반 말소리 이해 능력 집계 */
export async function getSpeechUnderstandingApi(): Promise<SpeechUnderstandingApiResponse> {
  const res = await baseApi.get<SpeechUnderstandingApiResponse>(
    'api/myhearing/speech-understanding',
  );
  return res.data;
}

/** 청취기록(EMA) 기반 월간 리포트 */
export async function getMonthlyReportApi(
  yearMonth: string,
): Promise<MonthlyReportResponse> {
  const res = await baseApi.get<MonthlyReportResponse>(
    'api/myhearing/monthly-report',
    { params: { yearMonth } },
  );
  return res.data;
}

/** 청취기록(EMA) 기반 월간 통계 — mo_config_ema_stat 동적 집계 */
export async function getDynamicStatDataApi(
  yearMonth: string,
): Promise<DynamicStatResponse> {
  const res = await baseApi.get<DynamicStatResponse>(
    'api/myhearing/stat-configs/data',
    { params: { yearMonth } },
  );
  return res.data;
}

/** 내 보청기 탭 — 보청기 카드·급여 현황 */
export async function getMyHearingDevicesApi(): Promise<GetMyHearingDevicesResponse> {
  const res = await baseApi.get<GetMyHearingDevicesResponse>(
    'api/myhearing/devices',
  );
  return res.data;
}

/** 급여 현황(/claim) — 요약·타임라인·서류 체크리스트 */
export async function getMyHearingClaimApi(
  saleId?: number,
): Promise<GetMyHearingClaimResponse> {
  const res = await baseApi.get<GetMyHearingClaimResponse>(
    'api/myhearing/claim',
    {
      params: saleId != null ? { saleId } : undefined,
    },
  );
  return res.data;
}

/** 보증 관리(/warranty/:customerHearingAidId) — 보청기 1건 + 수리 / AS 이력 */
export async function getMyHearingWarrantyDetailApi(
  customerHearingAidId: number,
): Promise<GetMyHearingWarrantyDetailResponse> {
  const res = await baseApi.get<GetMyHearingWarrantyDetailResponse>(
    `api/myhearing/warranty/${customerHearingAidId}`,
  );
  return res.data;
}

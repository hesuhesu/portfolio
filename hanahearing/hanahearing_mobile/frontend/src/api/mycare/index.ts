import { baseApi } from '@/common/utils/axiosConfig';

export interface CareJourneyStepResponse {
  stepNo: number;
  scheduledDate: string | null;
  stepMemo: string | null;
  startedAt: string | null;
  completedAt: string | null;
}

export interface GetCareJourneyResponse {
  serviceJourneyId: number;
  currentStepNo: number;
  completedAt: string | null;
  steps: CareJourneyStepResponse[];
}

/** 케어 여정 조회 — PC GET /api/customer/{id}/service-journey 와 동일 DB */
export async function getCareJourneyApi(): Promise<GetCareJourneyResponse | null> {
  const res = await baseApi.get<GetCareJourneyResponse>('api/mycare/journey');
  if (!res.data?.serviceJourneyId) {
    return null;
  }
  return res.data;
}

export interface MyCareDocumentResponse {
  id: string;
  title: string;
  category: 'contract' | 'subsidy' | 'warranty' | 'receipt' | 'report';
  registeredDate: string | null;
  fileUrl: string | null;
  fileOrgName: string | null;
  /** insurance_document.sale_id — 보청기별 필터용 */
  saleId: number | null;
}

export interface MyCareDocumentSummaryResponse {
  all: number;
  contract: number;
  subsidy: number;
}

export interface GetMyCareDocumentsResponse {
  documents: MyCareDocumentResponse[];
  summary: MyCareDocumentSummaryResponse;
}

/** 문서함 목록 — 홈 documentCount 와 동일 데이터 소스 */
export async function getMyCareDocumentsApi(): Promise<GetMyCareDocumentsResponse> {
  const res = await baseApi.get<GetMyCareDocumentsResponse>(
    'api/mycare/documents',
  );
  return {
    documents: res.data?.documents ?? [],
    summary: res.data?.summary ?? { all: 0, contract: 0, subsidy: 0 },
  };
}

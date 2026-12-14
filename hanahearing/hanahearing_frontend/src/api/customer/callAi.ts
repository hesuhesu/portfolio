import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';
import { PostCustomerApiForm } from '../../page/customer/register/left/interface';

const url = 'api/customer';

export type CallAiCandidateCustomer = {
  customerPhoneNumberId: number;
  customerInfo?: {
    customerId: number;
    name: string;
  };
  phoneType?: string;
  number?: string;
  defaultFlag?: boolean;
  franchiseId?: number;
  franchiseTxt?: string;
};

export type CallAiPendingListItem = {
  requestId: number;
  customerId?: number | null;
  customerName?: string;
  customerAlias?: string;
  franchiseId?: number;
  franchiseName?: string;
  dbid?: string;
  isReservation: number;
  isConsultation: number;
  /** 부분 저장 완료 시에만 채워짐 — 있으면 해당 타입 모달 페이지를 만들지 않음 */
  confirmedReserveId?: number | null;
  confirmedConsultationId?: number | null;
  customerResolutionStatus: string;
  reviewStatus: string;
  /** 통화 시작 시각 — 목록 API 정렬 기준(call_started_at DESC) */
  callStartedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CallAiPendingDetail = CallAiPendingListItem & {
  caller?: string;
  callee?: string;
  callStartedAt?: string;
  callEndedAt?: string;
  matchedPhoneNumber?: string;
  classificationReason?: string;
  gptStatus?: string;
  audioFileUrl?: string;
  transcriptFileUrl?: string;
  /** 서버가 전사 파일에서 읽어 온 통화 원문(검토 모달 상담 내용) */
  transcriptText?: string;
  // pending 상세의 draft는 확정 전 임시 폼 데이터다.
  reservationDraft?: Record<string, unknown>;
  /** CARP·consultationSummary·transcript·reportPreviewText 등 검토용 초안 */
  consultationDraft?: Record<string, unknown>;
  candidateCustomers: CallAiCandidateCustomer[];
  createdAt?: string;
  updatedAt?: string;
};

export type CallAiDraftPayload = Record<string, unknown>;

/** confirm API result (DefaultRes.result) */
export type CallAiConfirmResult = {
  requestId?: number;
  reserveId?: number | null;
  consultationId?: number | null;
  reviewStatus?: string;
  googleSheetUpdated?: boolean;
  googleSheetRowNumber?: number | null;
};

export type CallAiConfirmPayload = {
  resolutionType?: 'EXISTING' | 'NEW';
  selectedCustomerId?: number;
  selectedCustomerPhoneNumberId?: number;
  newCustomer?: Partial<PostCustomerApiForm>;
  saveReservation: boolean;
  saveConsultation: boolean;
  reservationDraft: CallAiDraftPayload;
  consultationDraft: CallAiDraftPayload;
};

export async function getCustomerCallAiPendingListApi(
  franchiseId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/call-ai/pending`, {
      params: { franchiseId },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getCustomerCallAiPendingDetailApi(
  requestId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/call-ai/pending/${requestId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postCustomerCallAiConfirmApi(
  requestId: number,
  data: CallAiConfirmPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/call-ai/pending/${requestId}/confirm`,
      data,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

export type CallAiRejectPayload = {
  reason?: string;
  rejectReservation: boolean;
  rejectConsultation: boolean;
};

/** pending 검토 거절 — confirm 과 같이 예약/상담 중 지정한 쪽만 처리 */
export async function postCustomerCallAiRejectApi(
  requestId: number,
  body: CallAiRejectPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/call-ai/pending/${requestId}/reject`,
      body,
    );
  } catch (err: any) {
    throw err?.response;
  }
}

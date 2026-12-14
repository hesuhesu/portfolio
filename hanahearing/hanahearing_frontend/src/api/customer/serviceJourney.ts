import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

export interface ServiceJourneyAttachmentUploadParams {
  stepNo: number;
  templateItemId: number;
  file: File;
}

const url = 'api/customer';

/** PUT /service-journey/focus — null은 해당 축 대표 없음 */
export interface ServiceJourneyFocusPayload {
  experienceId: number | null;
  saleId: number | null;
}

export async function getCustomerServiceJourneyApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/service-journey`);
  } catch (err: any) {
    return err?.response;
  }
}

export async function putCustomerServiceJourneyFocusApi(
  customerId: number,
  payload: ServiceJourneyFocusPayload | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(
      `${url}/${customerId}/service-journey/focus`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface ServiceJourneyReconcilePayload {
  serviceJourneyId?: number | null;
}

/** GET 전 백엔드 동기화(AUTO 체크 등); 호출부에서 매 fetch와 함께 사용 */
export async function postCustomerServiceJourneyReconcileApi(
  customerId: number,
  payload?: ServiceJourneyReconcilePayload | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${customerId}/service-journey/reconcile`,
      payload ?? {},
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface ServiceJourneyChecklistItemPatchPayload {
  journeyStepItemId: number;
  checked: boolean;
}

export interface ServiceJourneyChecklistPatchPayload {
  items: ServiceJourneyChecklistItemPatchPayload[];
}

export interface ServiceJourneyForceCompletePayload {
  reason: string;
}

export interface ServiceJourneyStepMemoPayload {
  memo: string | null;
}

/** 현재 스텝 체크리스트만 수정 가능 (백엔드 검증) */
export async function patchCustomerServiceJourneyChecklistApi(
  customerId: number,
  stepNo: number,
  payload: ServiceJourneyChecklistPatchPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${customerId}/service-journey/steps/${stepNo}/checklist`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 현재 스텝 강제 완료 처리 (사유 필수) */
export async function patchCustomerServiceJourneyForceCompleteApi(
  customerId: number,
  stepNo: number,
  payload: ServiceJourneyForceCompletePayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${customerId}/service-journey/steps/${stepNo}/force-complete`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 현재 스텝 메모 저장/삭제 (포커스 아웃 자동 저장) */
export async function patchCustomerServiceJourneyStepMemoApi(
  customerId: number,
  stepNo: number,
  payload: ServiceJourneyStepMemoPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${customerId}/service-journey/steps/${stepNo}/memo`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface ServiceJourneyScheduledDatePatchPayload {
  scheduledDate: string | null;
}

/** 스텝 8~12만 허용(1~7은 백엔드 400). 예정일 입력 UI는 별도 화면에서 연동 */
export async function patchCustomerServiceJourneyScheduledDateApi(
  customerId: number,
  stepNo: number,
  payload: ServiceJourneyScheduledDatePatchPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `${url}/${customerId}/service-journey/steps/${stepNo}/scheduled-date`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 스텝 첨부 업로드 — multipart `file`, 쿼리 `templateItemId` */
export async function postCustomerServiceJourneyStepAttachmentApi(
  customerId: number,
  params: ServiceJourneyAttachmentUploadParams,
): Promise<DefaultResType> {
  try {
    const { stepNo, templateItemId, file } = params;
    const formData = new FormData();
    formData.append('file', file);
    return await baseApi.post(
      `${url}/${customerId}/service-journey/steps/${stepNo}/attachments`,
      formData,
      {
        params: { templateItemId },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

/** 서비스 여정 첨부 삭제(소프트) */
export async function deleteCustomerServiceJourneyAttachmentApi(
  customerId: number,
  attachmentId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${customerId}/service-journey/attachments/${attachmentId}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface ServiceJourneyRollbackRequestPayload {
  requestReason?: string | null;
}

/** 7일 수정창 만료 후 본부 롤백 요청 */
export async function postCustomerServiceJourneyRollbackRequestApi(
  customerId: number,
  stepNo: number,
  payload?: ServiceJourneyRollbackRequestPayload | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${customerId}/service-journey/steps/${stepNo}/rollback-request`,
      payload ?? {},
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface ServiceJourneyRestartFromStepPayload {
  fromStepNo?: number;
}

/** 판매 제품 변경 등 — fromStepNo(기본 8)부터 체크·첨부 초기화 */
export async function postCustomerServiceJourneyRestartFromStepApi(
  customerId: number,
  payload?: ServiceJourneyRestartFromStepPayload | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `${url}/${customerId}/service-journey/restart-from-step`,
      payload ?? { fromStepNo: 8 },
    );
  } catch (err: any) {
    return err?.response;
  }
}

export interface HqServiceJourneyRollbackListParams {
  status?: string;
  franchiseId?: number | null;
  /** 고객명·별칭 부분 일치 */
  customerKeyword?: string | null;
  pageNo?: number;
  limit?: number;
  sortBy?: string | null;
  sortDir?: 'asc' | 'desc' | null;
}

/** 본부 — 여정 롤백 요청 목록 */
export async function getHqServiceJourneyRollbackListApi(
  params: HqServiceJourneyRollbackListParams,
): Promise<DefaultResType> {
  try {
    return await baseApi.get('api/hq/service-journey-rollback', { params });
  } catch (err: any) {
    return err?.response;
  }
}

export interface HqServiceJourneyRollbackReviewPayload {
  status: 'APPROVED' | 'REJECTED';
  reviewMemo?: string | null;
}

/** 본부 — 여정 롤백 승인/거절 */
export async function postHqServiceJourneyRollbackReviewApi(
  rollbackRequestId: number,
  payload: HqServiceJourneyRollbackReviewPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(
      `api/hq/service-journey-rollback/${rollbackRequestId}/review`,
      payload,
    );
  } catch (err: any) {
    return err?.response;
  }
}

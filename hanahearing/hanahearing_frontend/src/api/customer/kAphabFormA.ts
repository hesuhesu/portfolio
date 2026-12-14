import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/customer';

/** 백엔드 checklist item_label 과 동일해야 K-APHAB 행 분기 가능 */
export const K_APHAB_FORM_A_ITEM_LABEL = 'K-APHAB baseline (Form A)';

/** 스텝2: Form A는 수동(오프라인) 처리 — 체크리스트·점수 집계에서 제외 */
export function isKaphabFormAChecklistHiddenOnStep2(
  stepNo: number,
  itemLabel: string,
): boolean {
  return stepNo === 2 && itemLabel === K_APHAB_FORM_A_ITEM_LABEL;
}

export interface CustomerKAphabFormAResult {
  customerId: number;
  recordDate: string;
  snapshotName: string | null;
  snapshotGender: string | null;
  snapshotBirth: string | null;
  hearingAidWearing: boolean | null;
  q1: number | null;
  q2: number | null;
  q3: number | null;
  q4: number | null;
  q5: number | null;
  q6: number | null;
  q7: number | null;
  q8: number | null;
  q9: number | null;
  q10: number | null;
  pdfFileKey: string | null;
  pdfGeneratedAt: string | null;
}

export interface CustomerKAphabFormAPayload {
  hearingAidWearing?: boolean | null;
  q1?: number | null;
  q2?: number | null;
  q3?: number | null;
  q4?: number | null;
  q5?: number | null;
  q6?: number | null;
  q7?: number | null;
  q8?: number | null;
  q9?: number | null;
  q10?: number | null;
}

/** K-APHAB Form A 설문 원본 조회 (미리보기 준비 1단계) */
export async function getCustomerKAphabFormAApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/k-aphab/form-a`);
  } catch (err: any) {
    return err?.response;
  }
}

/** K-APHAB Form A 저장 (PDF 미생성 시 재저장 트리거에 재사용) */
export async function putCustomerKAphabFormAApi(
  customerId: number,
  payload: CustomerKAphabFormAPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${customerId}/k-aphab/form-a`, payload);
  } catch (err: any) {
    return err?.response;
  }
}

/** K-APHAB Form A PDF Blob 조회 (미리보기/다운로드 공통) */
export async function getCustomerKAphabFormAPdfApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/k-aphab/form-a/pdf`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/** K-APHAB Form A 미리보기 이미지(페이지 배열) 조회 */
export async function getCustomerKAphabFormAPreviewPrintApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/${customerId}/k-aphab/form-a/preview-print`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

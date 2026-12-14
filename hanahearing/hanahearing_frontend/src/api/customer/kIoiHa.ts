import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/customer';

/** 백엔드 checklist item_label 과 동일해야 K-IOI-HA 행 분기 가능 */
export const K_IOI_HA_ITEM_LABEL = 'K-IOI-HA (최종 만족도·사용결과)';

export interface CustomerKIoiHaResult {
  customerId: number;
  recordDate: string;
  snapshotName: string | null;
  snapshotGender: string | null;
  snapshotBirth: string | null;
  q1: number | null;
  q2: number | null;
  q3: number | null;
  q4: number | null;
  q5: number | null;
  q6: number | null;
  q7: number | null;
  pdfFileKey: string | null;
  pdfGeneratedAt: string | null;
}

export interface CustomerKIoiHaPayload {
  q1?: number | null;
  q2?: number | null;
  q3?: number | null;
  q4?: number | null;
  q5?: number | null;
  q6?: number | null;
  q7?: number | null;
}

/** K-IOI-HA 설문 원본 조회 (미리보기 준비 1단계) */
export async function getCustomerKIoiHaApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/k-ioi-ha`);
  } catch (err: any) {
    return err?.response;
  }
}

/** K-IOI-HA 저장 (PDF 미생성 시 재저장 트리거에 재사용) */
export async function putCustomerKIoiHaApi(
  customerId: number,
  payload: CustomerKIoiHaPayload,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${customerId}/k-ioi-ha`, payload);
  } catch (err: any) {
    return err?.response;
  }
}

/** K-IOI-HA PDF Blob 조회 (미리보기/다운로드 공통) */
export async function getCustomerKIoiHaPdfApi(
  customerId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${customerId}/k-ioi-ha/pdf`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

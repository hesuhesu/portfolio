import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetPurchaseApiForm,
  GetPurchaseSearchApiForm,
  PatchPurchaseIdApiForm,
  PostPurchaseApiForm,
  PostPurchaseListApiForm,
  PostPurchasePaymentIdApiForm,
  PostPurchaseRetryIdApiForm,
} from '../interface/purchase';

const url = '/api/purchase';

/**
 * 구매 요청 내역 리스트 조회
 * GET /api/purchase
 */
export async function getPurchaseApi(
  data: GetPurchaseApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: { ...data, siteIds: data.siteIds?.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청자재 합계 금액
 * GET /api/purchase/total
 */
export async function getPurchaseTotalApi(
  siteIds: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/total`, {
      params: { siteIds: siteIds.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 검색
 * GET /api/purchase/search
 */
export async function getPurchaseSearchApi(
  data: GetPurchaseSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: { ...data, siteIds: data.siteIds?.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청 상태 변경 이력 조회
 * GET /api/purchase/history/{id}
 */
export async function getPurchaseHistoryIdApi(
  id: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/history/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 내역 리스트 엑셀 다운로드
 * GET /api/purchase/excel/list
 */
export async function getPurchaseExcelListApi({
  gubun,
  siteIds,
}: {
  gubun: string;
  siteIds: number[];
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel/list`, {
      params: { gubun: gubun, siteIds: siteIds.join(',') },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 상세 조회
 * GET /api/purchase/detail/{id}
 */
export async function getPurchaseDetailIdApi(
  id: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/detail/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 변경
 * PATCH /api/purchase/{id}
 */
export async function patchPurchaseIdApi(
  data: PatchPurchaseIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 처리
 * POST /api/purchase
 */
export async function postPurchaseApi(
  data: PostPurchaseApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 처리
 * POST /api/purchase/retry/{id}
 */
export async function postPurchaseRetryIdApi(
  data: PostPurchaseRetryIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/retry/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 반려 처리
 * POST /api/purchase/returned/{id}
 */
export async function postPurchaseReturnedIdApi({
  id,
  comment,
}: {
  id: number | null;
  comment: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/returned/${id}`, { comment });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 품목 변경
 * POST /api/purchase/product/{id}
 */
export async function postPurchaseProductIdApi({
  id,
  materialId,
}: {
  id: number | null;
  materialId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/product/${id}`, {
      materialId: materialId,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 완료 처리
 * POST /api/purchase/payment/{id}
 */
export async function postPurchasePaymentIdApi(
  data: PostPurchasePaymentIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/payment/${data?.id}`, {
      quantity: data?.quantity,
      comment: data?.comment,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 발주완료 처리
 * POST /api/purchase/ordered/{id}
 */
export async function postPurchaseOrderedIdApi({
  id,
  comment,
  quantity,
  dueDate,
}: {
  id: number | null;
  comment: string;
  quantity: number;
  dueDate: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/ordered/${id}`, {
      comment: comment,
      quantity: quantity,
      dueDate: dueDate,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 구매 요청 처리
 * POST /api/purchase/list
 */
export async function postPurchaseListApi(
  data: PostPurchaseListApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 완료 처리
 * POST /api/purchase/cancel/{id}
 */
export async function postPurchaseCancelIdApi({
  id,
  comment,
}: {
  id: number | null;
  comment: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/cancel/${id}`, { comment });
  } catch (err: any) {
    return err?.response;
  }
}

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  emptyListApiResponse,
  shouldSkipSiteIdQuery,
  shouldSkipSiteIdsQuery,
} from '../common/utils/apiQuerySkip';
import {
  GetMaterialCategoryApiForm,
  GetMaterialRequestApiForm,
  GetMaterialRequestSearchApiForm,
  GetMaterialSearchApiForm,
  GetMaterialSearchCategoryApiForm,
  GetMaterialSearchMaterialApiForm,
  PatchMaterialApiForm,
  PatchMaterialRequestIdApiForm,
  PostMaterialRequestListApiForm,
  PostMaterialRequestPaymentIdApiForm,
} from '../interface/material';

const url = '/api/material';

/**
 * 자재DATA상세 조회 api
 * GET /api/material/materialId
 */
export async function getMaterialMaterialIdApi({
  materialId,
  siteId,
}: {
  materialId: number | null;
  siteId: number | null;
}): Promise<DefaultResType> {
  if (shouldSkipSiteIdQuery(siteId) || shouldSkipSiteIdQuery(materialId)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/${materialId}`, {
      params: { siteId: siteId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자제Data - 자재목록 조회 api
 * GET /api/material
 */
export async function getMaterialApi({
  siteIds,
  limit,
  pageNo,
}: {
  siteIds: number[];
  limit: number;
  pageNo: number;
}): Promise<DefaultResType> {
  if (shouldSkipSiteIdsQuery(siteIds, limit, pageNo)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(url, {
      params: { siteIds: siteIds.join(','), limit: limit, pageNo: pageNo },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 카테고리로 품목 검색하기
 * GET /api/material/search
 */
export async function getMaterialSearchApi(
  data: GetMaterialSearchApiForm,
): Promise<DefaultResType> {
  if (shouldSkipSiteIdQuery(data.siteId)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 카테고리 1,2,3으로 자재 DATA 검색하기 | lv2 ~ lv3
 * GET /api/material/search/material
 */
export async function getMaterialSearchMaterialApi(
  data: GetMaterialSearchMaterialApiForm,
): Promise<DefaultResType> {
  if (shouldSkipSiteIdQuery(data.siteId)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/search/material`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 DATA 카테고리 셀렉트 박스 api
 * GET /api/material/search/category
 */
export async function getMaterialSearchCategoryApi(
  data: GetMaterialSearchCategoryApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search/category`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 DATA 메뉴얼 다운로드
 * GET /api/material/manual
 */
export async function getMaterialManualApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/manual`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 DATA 업로드 양식 다운로드
 * GET /api/material/excel/template
 */
export async function getMaterialExcelTemplateApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel/template`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 DATA 목록 엑셀파일로 다운로드
 * GET /api/material/excel/list
 */
export async function getMaterialExcelListApi(
  siteIds: number[],
): Promise<DefaultResType> {
  if (shouldSkipSiteIdsQuery(siteIds)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/excel/list`, {
      params: { siteIds: siteIds.join(',') },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 데이터 카테고리 목록 조회
 * GET /api/material/category
 */
export async function getMaterialCategoryApi(
  data: GetMaterialCategoryApiForm,
): Promise<DefaultResType> {
  if (shouldSkipSiteIdQuery(data.siteId)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/category`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 데이터 수정
 * PATCH /api/material
 */
export async function patchMaterialApi(
  data: PatchMaterialApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}?siteId=${data.siteId}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 DATA 목록 엑셀파일 업로드
 * POST /api/material/excel/list
 */
export async function postMaterialExcelListApi(
  formData: FormData,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/excel/list`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      responseType: 'blob', // ← 추가 (핵심)
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자제 DATA 최근 업데이트 이력(2개)
 * POST /api/material/latest/update/list
 */
export async function getMaterialLatestUpdateListApi(
  siteId: number | null,
): Promise<DefaultResType> {
  if (shouldSkipSiteIdQuery(siteId)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url}/latest/update/list`, {
      params: { siteId: siteId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = '/api/material/request';

/**
 * 자재요청 - 요청내역 조회 api
 * GET /api/material/request
 */
export async function getMaterialRequestApi(
  data: GetMaterialRequestApiForm,
): Promise<DefaultResType> {
  if (
    shouldSkipSiteIdsQuery(data.siteIds, data.limit, data.pageNo)
  ) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(url2, {
      params: { ...data, siteIds: data.siteIds.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청 자재 합계 금액
 * GET /api/material/request/total
 */
export async function getMaterialRequestTotalApi(
  siteIds: number[],
): Promise<DefaultResType> {
  if (shouldSkipSiteIdsQuery(siteIds)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url2}/total`, {
      params: { siteIds: siteIds.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 요청 내역 검색
 * GET /api/material/request/search
 */
export async function getMaterialRequestSearchApi(
  data: GetMaterialRequestSearchApiForm,
): Promise<DefaultResType> {
  if (shouldSkipSiteIdsQuery(data.siteIds)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url2}/search`, {
      params: { ...data, siteIds: data.siteIds.join(',') },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청 상태 변경 이력 조회
 * GET /api/material/request/history/{id}
 */
export async function getMaterialRequestHistoryId(
  id: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/history/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청 상태 변경 이력 조회
 * GET /api/material/request/history/{id}
 */
export async function getMaterialRequestExcelListApi({
  siteIds,
  gubun,
}: {
  siteIds: number[];
  gubun: string;
}): Promise<DefaultResType> {
  if (shouldSkipSiteIdsQuery(siteIds)) {
    return emptyListApiResponse();
  }
  try {
    return await baseApi.get(`${url2}/excel/list`, {
      params: { siteIds: siteIds.join(','), gubun: gubun },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 요청 상세 조회
 * GET /api/material/request/detail/{id}
 */
export async function getMaterialRequestDetailIdApi(
  id: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url2}/detail/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 요청 상세 내용 변경
 * PATCH /api/material/request/{id}
 */
export async function patchMaterialRequestIdApi(
  data: PatchMaterialRequestIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url2}/${data.id}`, {
      vendors: data?.vendors,
      description: data?.description,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 품목 변경하기
 * PATCH /api/material/request/product/{id}
 */
export async function patchMaterialRequestProductIdApi({
  id,
  materialId,
}: {
  id: number | null;
  materialId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url2}/product/${id}`, {
      materialId: materialId,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 재요청 처리
 * POST /api/material/request/retry/{id}
 */
export async function postMaterialRequestRetryIdApi({
  id,
  comment,
  quantity,
}: {
  id: number | null;
  comment: string;
  quantity: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/retry/${id}`, {
      comment: comment,
      quantity: quantity,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 자재 지급 요청
 * POST /api/material/request/list
 */
export async function postMaterialRequestListApi(
  data: PostMaterialRequestListApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/list`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 반려 처리
 * POST /api/material/request/returned/{id}
 */
export async function postMaterialRequestReturnedIdApi({
  id,
  comment,
}: {
  id: number | null;
  comment: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/returned/${id}`, { comment });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 지급 완료 처리
 * POST /api/material/request/payment/{id}
 */
export async function postMaterialRequestPaymentIdApi(
  data: PostMaterialRequestPaymentIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/payment/${data?.id}`, {
      quantity: data?.quantity,
      comment: data?.comment,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 요청 취소 처리
 * POST /api/material/request/cancel/{id}
 */
export async function postMaterialRequestCancelIdApi({
  id,
  comment,
}: {
  id: number | null;
  comment: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/cancel/${id}`, { comment });
  } catch (err: any) {
    return err?.response;
  }
}

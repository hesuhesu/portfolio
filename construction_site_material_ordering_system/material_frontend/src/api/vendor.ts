import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetVendorApiForm,
  PostVendorApiForm,
  PutVendorIdApiForm,
} from '../interface/vendor';

const url = '/api/vendor';

/**
 * 거래처 삭제
 * DELETE /api/vendor/{id}
 */
export async function deleteVendorIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 거래처 상세 조회
 * GET /api/vendor/{id}
 */
export async function getVendorIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 거래처 목록 조회
 * GET /api/vendor
 */
export async function getVendorApi(
  data: GetVendorApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 거래처 등록
 * POST /api/vendor
 */
export async function postVendorApi(
  data: PostVendorApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 거래처 수정
 * PUT /api/vendor/{id}
 */
export async function putVendorIdApi(
  data: PutVendorIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

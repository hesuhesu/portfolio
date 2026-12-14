import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetCompanyApiForm,
  PostCompanyApiForm,
  PutCompanyIdApiForm,
} from '../interface/company';

const url = '/api/company';

/**
 * 회사 상태 변경 (삭제 포함)
 * DELETE /api/company/{id}
 */
export async function deleteCompanyIdApi({
  id,
  status,
}: {
  id: number;
  status: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${id}`, {
      data: { status },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사 상세 조회
 * GET /api/company/{id}
 */
export async function getCompanyIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사 목록 조회
 * GET /api/company
 */
export async function getCompanyApi(
  data: GetCompanyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사 생성
 * PATCH /api/company/ceo/{id}
 */
export async function patchCompanyCeoIdApi({
  id,
  ceoname,
}: {
  id: number;
  ceoname: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/ceo/${id}`, { ceoname: ceoname });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사 생성
 * POST /api/company
 */
export async function postCompanyApi(
  data: PostCompanyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사 수정
 * PUT /api/company/{id}
 */
export async function putCompanyIdApi(
  data: PutCompanyIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

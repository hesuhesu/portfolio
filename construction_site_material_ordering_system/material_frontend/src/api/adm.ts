import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetAdmAccountApiForm,
  GetAdmCompanyApiForm,
  PutAdmCompanyIdApiForm,
} from '../interface/adm';

const url = '/api/adm';

/**
 * 계정관리 목록조회
 * GET /api/adm/account
 */
export async function getAdmAccountApi(
  data: GetAdmAccountApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/account`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 관리자 계정 상태 변경
 * POST /api/adm/account
 */
export async function postAdmAccountApi({
  uidList,
  ustatus,
}: {
  uidList: string[];
  ustatus: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/account`, {
      uidList: uidList,
      ustatus: ustatus,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 관리자 회사 삭제
 * DELETE /api/adm/company/{id}
 */
export async function deleteAdmCompanyIdApi({
  id,
  status,
}: {
  id: number;
  status: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/company/${id}`, {
      data: { status: status },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 관리자 회사 조회
 * GET /api/adm/company/{id}
 */
export async function getAdmCompanyIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/company/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사관리 목록조회
 * GET /api/adm/company
 */
export async function getAdmCompanyApi(
  data: GetAdmCompanyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/company`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 관리자 회사 수정
 * PUT /api/adm/company/{id}
 */
export async function putAdmCompanyIdApi(
  data: PutAdmCompanyIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/company/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

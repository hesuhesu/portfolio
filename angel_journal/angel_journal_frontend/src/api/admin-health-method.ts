import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  DeleteAdminHealthMethodOidApiForm,
  PostAdminHealthMethodApiForm,
  PutAdminHealthMethodOidApiForm,
} from '../interface/admin-health-method';

const url = '/api/health-method';

// 학교별 건강관리 쪽지 삭제
export async function deleteAdminHealthMethodOidApi(
  data: DeleteAdminHealthMethodOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(
      `${url}/${data.oid}?memberOid=${data.memberOid}&schoolOid=${data.schoolOid}`,
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 건강관리 쪽지 단일 조회
export async function getAdminHealthMethodOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교별 건강관리 쪽지 목록 조회
export async function getAdminHealthMethodApi(
  schoolOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: { schoolOid } });
  } catch (err: any) {
    return err?.response;
  }
}

// 학교별 건강관리 쪽지 생성
export async function postAdminHealthMethodApi(
  data: PostAdminHealthMethodApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학교별 건강관리 쪽지 수정
export async function putAdminHealthMethodOidApi(
  data: PutAdminHealthMethodOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

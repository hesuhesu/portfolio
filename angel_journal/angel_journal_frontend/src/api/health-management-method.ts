import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PutHealthManagementMethodOidApiForm } from '../interface/health-management-method';

const url = '/api/health-management-method';

// oid로 건강관리쪽지 조회(상세)
export async function getHealthManagementMethodOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// diaryLogOid로 건강관리쪽지 조회(상세)
export async function getHealthManagementMethodApi(
  diaryLogOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: { diaryLogOid } });
  } catch (err: any) {
    return err?.response;
  }
}

// 건강관리쪽지 생성
export async function postHealthManagementMethodApi(
  diaryLogOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, {
      diaryLogOid: diaryLogOid,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 건강관리쪽지 내용 수정
export async function putHealthManagementMethodOidApi(
  data: PutHealthManagementMethodOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

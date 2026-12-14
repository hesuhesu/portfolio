import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { PutHealthRoomPassOidApiForm } from '../interface/health-room-pass';

const url = '/api/health-room-pass';

// oid로 보건실 이용 확인증 조회(상세)
export async function getHealthRoomPassOidApi(
  oid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// diaryLogOid로 보건실 이용 확인증 조회(상세)
export async function getHealthRommPassApi(
  diaryLogOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: { diaryLogOid } });
  } catch (err: any) {
    return err?.response;
  }
}

// 보건실 이용 확인증 생성
export async function postHealthRoomPassApi(
  diaryLogOid: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, { diaryLogOid: diaryLogOid });
  } catch (err: any) {
    return err?.response;
  }
}

// 보건실 이용 확인증 내용 수정
export async function putHealthRoomPassOidApi(
  data: PutHealthRoomPassOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

import { DefaultResType } from '../../common/types/response';
import {
  PostChangeMyPasswordApiForm,
  PostUserMyInfoApiForm,
} from '../../common/types/user';
import { baseApi } from '../../common/utils/axiosConfig';
import { GetUserPendingFranchiseApiForm } from '../../page/account/interface/franchise';
import {
  GetUserPendingHqApiForm,
  PutUserStatusApiForm,
} from '../../page/account/interface/hq';

const url = 'api/user';

export async function getUserPendingHqApi(
  data: GetUserPendingHqApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/pending/hq`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getUserPendingFranchiseApi(
  data: GetUserPendingFranchiseApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/pending/franchise`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getUserApprovedApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/approved`, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function getUserApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {});
  } catch (err: any) {
    return err?.response;
  }
}

export async function putUserStatusApi(
  data: PutUserStatusApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/status`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getUserSignFileUserIdApi( // 유저 사인파일 조회
  userId: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/signFile/${userId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function postUserSignFileUserIdApi( // 유저 서명 파일 등록 / 수정
  userId: number | null,
  file: Blob | File,
): Promise<DefaultResType> {
  const formData = new FormData();
  formData.append('file', file);
  try {
    return await baseApi.post(`${url}/signFile/${userId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postUserMyInfoApi(
  data: PostUserMyInfoApiForm,
): Promise<DefaultResType> {
  // 본인 회원정보 수정
  try {
    return await baseApi.post(`${url}/myInfo`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postUserMyPasswordApi(
  data: PostChangeMyPasswordApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/myPassword`, data);
  } catch (err: any) {
    return err?.response;
  }
}

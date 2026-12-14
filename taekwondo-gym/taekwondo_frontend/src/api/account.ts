import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetV1GymAdmPhotoViewApiForm, PostV1GymAdmCreateApiForm, PostV1GymAdmResetSnsApiForm, PostV1GymAdmSelectApiForm, PostV1GymAdmUpdateApiForm, PostV1MyAdmSelectApiForm } from '../interface/account';

const url = 'api/v1/gym/adm';

export async function postV1GymAdmCreateApi( // 관리자 등록
  data: PostV1GymAdmCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/create`, data ,{
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getV1GymAdmPhotoViewApi( // 관리자 이미지 조회
  data: GetV1GymAdmPhotoViewApiForm,
): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/photo_view`, {
      params: data,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType = res.headers['content-type']?.split(';')[0] || 'image/jpeg';
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymAdmResetSnsApi( // 관리자 ID & PW SNS 전송
  data: PostV1GymAdmResetSnsApiForm  
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/reset_sns`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymAdmSelectApi( // 관리자 리스트 조회
  data: PostV1GymAdmSelectApiForm
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/select`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymAdmUpdateApi( // 관리자 정보 수정
  data: PostV1GymAdmUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/update`, data ,{
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

const url2 = 'api/v1/my-adm';

export async function postV1MyAdmSelectApi( // 관리자 자기 정보 조회
  data: PostV1MyAdmSelectApiForm
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/select`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1MyAdmUpdateApi( // 관리자 자기 정보 조회
  data: PostV1MyAdmSelectApiForm
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url2}/update`, data ,{
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetV1GymGymInfoImageViewApiForm,
  PostV1GymAdmCreateApiForm,
  PostV1GymAdmUpdateApiForm,
  PostV1GymCreateApiForm,
  PostV1GymUpdateApiForm,
} from '../interface/stamp_admin_management';

const url = 'api/v1/gym';

export async function postV1GymAdmCreateApi(
  data: PostV1GymAdmCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/adm/create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymAdmSelectApi(
  g_master_id: string,
  gym_id: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/adm/select`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymAdmUpdateApi(
  data: PostV1GymAdmUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/adm/update`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymCreateApi(
  data: PostV1GymCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function getV1GymGymInfoImageViewApi(
  data: GetV1GymGymInfoImageViewApiForm,
): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/gym_info_image_view`, {
      params: data,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType =
      res.headers['content-type']?.split(';')[0] || 'image/jpeg';
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymPdfTemplateApi(
  g_master_id: string,
  gym_id: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/pdf-template`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymSelectApi(
  g_master_id: string | null,
  gym_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/select`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1GymUpdateApi(
  data: PostV1GymUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/update`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

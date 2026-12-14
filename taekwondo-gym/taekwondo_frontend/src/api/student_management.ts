import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostV1StudentAttDeleteApiForm,
  PostV1StudentAttDetailInfoApiForm,
  PostV1StudentAttInsertApiForm,
  PostV1StudentAttSelectApiForm,
  PostV1StudentCreateApiForm,
  PostV1StudentCreateExcelApiForm,
  PostV1StudentDeleteApiForm,
  PostV1StudentSelectApiForm,
  PostV1StudentUpdateApiForm,
  PostV1StudentUpdateBySendCodeApiForm,
} from '../interface/student_management';

const url = 'api/v1/student';

export async function postV1StudentAttDeleteApi(
  data: PostV1StudentAttDeleteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/att/delete`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAttDetailInfoApi(
  data: PostV1StudentAttDetailInfoApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/att/detail-info`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAttInsertApi(
  data: PostV1StudentAttInsertApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/att/insert`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentAttSelectApi(
  data: PostV1StudentAttSelectApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/att/select`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentCreateApi(
  data: PostV1StudentCreateApiForm,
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

export async function postV1StudentCreateExcelApi(
  data: PostV1StudentCreateExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/create-excel`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentDeleteApi(
  data: PostV1StudentDeleteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/delete`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

export async function postV1StudentSelectApi(
  data: PostV1StudentSelectApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/select`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function getV1StudentStudentPhotoViewApi(
  gym_id: string | null,
  student_id: string | null,
  gym_user_img: string | null,
): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/student_photo_view`, {
      params: {
        gym_id,
        student_id,
        gym_user_img,
      },
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType = res.headers['content-type']?.split(';')[0] || 'image/jpeg';
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    console.error('이미지 로딩 실패:', err);
    throw err;
  }
}

export async function postV1StudentUpdateApi(
  data: PostV1StudentUpdateApiForm,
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

export async function postV1StudentUpdateBySendCodeApi(
  data: PostV1StudentUpdateBySendCodeApiForm,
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

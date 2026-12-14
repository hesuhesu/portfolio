import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  DeleteV1StudentInquiryApiForm,
  GetV1GymGymInfoImageViewApiForm,
  GetV1GymNoticeImageApiForm,
  GetV1StudentInquiryApiForm,
  GetV1StudentInquiryImageApiForm,
  PatchV1GymNoticeApiForm,
  PostV1GymCreateApiForm,
  PostV1GymNoticeApiForm,
  PostV1GymUpdateApiForm,
  PostV1StudentInquiryAnswerApiForm,
} from '../interface/stamp_admin_management';
import { getMimeTypeFromFilename } from '../utils/imageUtils';

const url = 'api/v1/gym';

export async function postV1GymCreateApi(data: PostV1GymCreateApiForm): Promise<DefaultResType> {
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
    const contentType = res.headers['content-type']?.split(';')[0] || 'image/jpeg';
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

export async function postV1GymUpdateApi(data: PostV1GymUpdateApiForm): Promise<DefaultResType> {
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

export async function getV1GymPdfTemplateApi(gym_id: string | null): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/pdf-template`, {
      params: { gym_id: gym_id },
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType = res.headers['content-type']?.split(';')[0] || 'image/jpeg';
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 리스트
export async function getV1GymNoticeListApi(gym_id: string | null, g_master_id: string | null) {
  try {
    return await baseApi.post(`${url}/gym_notice_list`, {
      gym_id: gym_id,
      g_master_id: g_master_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 등록
export async function postV1GymNotice(data: PostV1GymNoticeApiForm) {
  const formData = new FormData();
  formData.append('gym_id', data.gym_id);
  formData.append('g_master_id', data.g_master_id);
  formData.append('top_yn', data.top_yn);
  formData.append('display_yn', data.display_yn);
  formData.append('cn', data.cn);
  formData.append('title', data.title);
  // @ts-ignore
  // formData는 null을 비허용,,
  formData.append('display_start_ymd', data.display_start_ymd);
  // @ts-ignore
  // formData는 null을 비허용,,
  formData.append('display_end_ymd', data.display_end_ymd);
  if (data.file) formData.append('file', data.file);

  try {
    return await baseApi.post(`${url}/gym_notice_create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 첨부파일 이미지 조회
export async function getV1GymNoticeImage(params: GetV1GymNoticeImageApiForm) {
  try {
    const res = await baseApi.get(`${url}/gym-notice-file-view`, {
      params: params,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    return res;
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 삭제
export async function deleteV1GymNotice(data: any) {
  try {
    const res = await baseApi.post(`${url}/gym_notice_delete`, data);
    return res;
  } catch (err: any) {
    return err?.response;
  }
}

// 공지사항 수정
export async function patchV1GymNotice(data: PatchV1GymNoticeApiForm) {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => formData.append(key, value));

  if (data?.file && data?.file_nm) {
    const blob = new Blob([data?.file], { type: getMimeTypeFromFilename(data?.file_nm) });
    formData.append('file', new File([blob], data?.file_nm, { type: blob.type }));
  }

  try {
    return await baseApi.post(`${url}/gym_notice_update`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 문의사항 조회
export async function getV1StudentInquiry(data: GetV1StudentInquiryApiForm) {
  try {
    const res = await baseApi.post(`${url}/gym_qna_list`, data);
    return res;
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 문의사항 이미지 조회
export async function getV1StudentInquiryImage(params: GetV1StudentInquiryImageApiForm) {
  try {
    return await baseApi.get(`${url}/gym-qna-file-view`, {
      params,
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 문의사항 삭제
export async function deleteV1StudentInquiry(data: DeleteV1StudentInquiryApiForm) {
  try {
    const res = await baseApi.post(`${url}/gym-qna-delete`, data);
    return res;
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 문의사항 답변 등록
export async function postV1StudentInquiryAnswer(data: PostV1StudentInquiryAnswerApiForm) {
  try {
    const res = await baseApi.post(`${url}/gym-qna-update`, data);
    return res;
  } catch (err: any) {
    return err?.response;
  }
}

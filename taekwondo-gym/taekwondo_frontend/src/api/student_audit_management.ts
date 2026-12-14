import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostV1StudentAuditInsertApiForm,
  PostV1StudentAuditNotPassedApiForm,
  PostV1StudentAuditSelectTargetApiForm,
  PostV1StudentAuditUpdateApiForm,
  PostV1StudentResultBdgCreateApiForm,
  PostV1StudentResultSelectSaveApiForm,
} from '../interface/student_audit_management';

const url = 'api/v1/student';

// 수련생 심사 등록
export async function postV1StudentAuditInsertApi(
  data: PostV1StudentAuditInsertApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/insert`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 심사 최종 불합격 처리
export async function postV1StudentAuditNotPassedApi(
  data: PostV1StudentAuditNotPassedApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/not-passed`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 심사 결과 조회
export async function postV1StudentAuditSelectResultApi(
  g_master_id: string | null,
  gym_id: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/select-result`, {
      g_master_id: g_master_id,
      gym_id: gym_id,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 심사 대상 조회
export async function postV1StudentAuditSelectTargetApi(
  data: PostV1StudentAuditSelectTargetApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/select-target`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 심사 수정
export async function postV1StudentAuditUpdateApi(
  data: PostV1StudentAuditUpdateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/audit/update`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 배지 첨부파일 조회
export async function getV1StudentResultBdgAuditFileViewApi(file_id: string): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/result/bdg_audit_file_view`, {
      params: {
        file_id,
      },
      responseType: 'arraybuffer', // arraybuffer로 받기
    });
    const contentType =
  res.headers['content-type']?.split(';')[0] ??
  (file_id.toLowerCase().endsWith('.mp4') ? 'video/mp4' : 'image/jpeg');
    const blob = new Blob([res.data], { type: contentType });
    return blob;
  } catch (err: any) {
    console.error('이미지 로딩 실패:', err);
    throw err;
  }
}

// 수련생 배지 발급
export async function postV1StudentResultBdgCreateApi(
  data: PostV1StudentResultBdgCreateApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/result/bdg_create`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 수련생 배지 이미지 조회
export async function getV1StudentResultBdgImgViewApi(bdg_id: string | null): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/result/bdg_img_view`, {
      params: { bdg_id },
      responseType: 'text', // SVG는 텍스트 형태로 받는다
    });

    const contentType = res.headers['content-type']?.split(';')[0] || 'image/svg+xml';
    const blob = new Blob([res.data], { type: contentType });

    /*
    const blob = await getV1StudentResultBdgImgViewApi('123');
    const url = URL.createObjectURL(blob);
    * */
    return blob;
  } catch (err: any) {
    console.error('이미지 로딩 실패:', err);
    throw err;
  }
}

// 수련생 배지 PDF 승급증 조회
export async function getV1StudentResultBdgPdfViewApi(pdf_id: string | null): Promise<Blob> {
  try {
    const res = await baseApi.get(`${url}/result/bdg_pdf_view`, {
      params: {
        pdf_id,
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

// 수련생 심사 결과 리스트
export async function postV1StudentResultSelectSaveApi(
  data: PostV1StudentResultSelectSaveApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/result/select-save`, data);
  } catch (err: any) {
    return err?.response;
  }
}

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetWorkerApiForm,
  GetWorkerExcelApiForm,
  PatchWorkerApiForm,
  PatchWorkerOidHealthApiForm,
  PostWorkerApiForm,
  PostWorkerExcelApiForm,
} from '../interface/worker';

const url = '/api/worker';

// 교직원 삭제
export async function deleteWorkerApi(
  workerOid: number[],
): Promise<DefaultResType> {
  try {
    const query = workerOid.map((id) => `workerOid=${id}`).join('&');
    const url = `/api/worker?${query}`;
    return await baseApi.delete(url);
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 삭제 체크
export async function getWorkerRemoveCheckApi(
  workerOid: number[],
): Promise<DefaultResType> {
  try {
    // const params = new URLSearchParams();
    // studentOid.forEach((id) => params.append('studentOid', String(id)));

    return await baseApi.post(`${url}/remove-check`, {
      workerOid: workerOid,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 교직원 목록 조회
export async function getWorkerApi(
  data: GetWorkerApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 테이블 내용 엑셀 다운로드
export async function getWorkerExcelApi(
  data: GetWorkerExcelApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel`, {
      params: data,
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 교직원 정보 수정
export async function patchWorkerApi(
  data: PatchWorkerApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 교직원 건강상태/주의사항 수정
export async function patchWorkerOidHealthApi(
  data: PatchWorkerOidHealthApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}/health`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 교직원 등록
export async function postWorkerApi(
  data: PostWorkerApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

export async function postWorkerOnlyApi(
  data: PostWorkerApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/only`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 엑셀로 교직원 추가
export async function postWorkerExcelApi(
  data: PostWorkerExcelApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();

    // 파일 append
    if (data.file) {
      formData.append('file', data.file as Blob);
    }

    // API 호출
    return await baseApi.post(
      `${url}/excel?schoolOid=${data.schoolOid}&year=${data.year}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

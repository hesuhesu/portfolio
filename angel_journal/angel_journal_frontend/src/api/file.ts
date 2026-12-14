import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetFileApiForm,
  PatchFileApiForm,
  PostFileApiForm,
} from '../interface/file';

const url = '/api/file';

// 도메인별 파일 삭제
export async function deleteFileApi({
  fileDomain,
  oid,
}: {
  fileDomain: string;
  oid: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}?fileDomain=${fileDomain}&oid=${oid}`);
  } catch (err: any) {
    return err?.response;
  }
}

// 도메인별 파일 목록 조회
export async function getFileApi(
  data: GetFileApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: {
        fileDomain: data.fileDomain,
        fileType: data.fileType,
        parentDomainOid: data.parentDomainOid,
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 파일 양식(엑셀) 다운로드
export async function getFileTemplateApi(
  type: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/template`, {
      params: { type },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 도메인별 파일 다운로드 (단일)
export async function getFileDownloadOidApi({
  oid,
  fileDomain,
}: {
  oid: number | null;
  fileDomain: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/download/${oid}`, {
      params: { fileDomain },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 도메인별 파일 수정
export async function patchFileApi(
  data: PatchFileApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    formData.append('file', data.file as Blob);

    return await baseApi.patch(
      `${url}?fileDomain=${data.fileDomain}&fileType=${data.fileType}&fileOid=${data.fileOid}&parentDomainOid=${data.parentDomainOid}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

// 도메인별 파일 업로드
export async function postFileApi(
  data: PostFileApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();

    // ✅ 파일 배열을 FormData에 하나씩 append
    data.files.forEach((file) => {
      formData.append('files', file);
    });

    return await baseApi.post(
      `${url}?parentDomainOid=${data.parentDomainOid}&fileDomain=${data.fileDomain}&fileType=${data.fileType}`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

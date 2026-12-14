import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetStudentApiForm,
  GetStudentCountApiForm,
  GetStudentExcelApiForm,
  PatchStudentApiForm,
  PatchStudentOidHealthApiForm,
  PatchStudentTransferApiForm,
  PostStudentApiForm,
  PostStudentExcelApiForm,
} from '../interface/student';

const url = '/api/student';

// 학생 삭제(1번째: batch 분할 요청, 2번째: 단일 삭제 요청)
// const chunkArray = (arr: any[], size: number) =>
//   arr.reduce(
//     (acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]),
//     [],
//   );

// export async function deleteStudentApi(studentOid: number[]) {
//   const chunks = chunkArray(studentOid, 100);
//   for (const chunk of chunks) {
//     const query = chunk.map((id: number) => `studentOid=${id}`).join('&');
//     await baseApi.delete(`/api/student?${query}`);
//   }
// }
export async function deleteStudentApi(
  studentOid: number[],
): Promise<DefaultResType> {
  try {
    // const query = studentOid.map((id) => `studentOid=${id}`).join('&');
    const url = `/api/student`;
    // @ts-ignore
    // delete 지만 일단 body로..
    return await baseApi.delete(url, { data: { studentOid: studentOid } });
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 목록 조회
export async function getStudentApi(
  data: GetStudentApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 테이블 내용 엑셀 다운로드
export async function getStudentExcelApi(
  data: GetStudentExcelApiForm,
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

// 학생 삭제 체크
export async function getStudentRemoveCheckApi(
  studentOid: number[],
): Promise<DefaultResType> {
  try {
    // const params = new URLSearchParams();
    // studentOid.forEach((id) => params.append('studentOid', String(id)));

    return await baseApi.post(`${url}/remove-check`, {
      studentOid: studentOid,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 인원 수 정보 조회
export async function getStudentCountApi(
  data: GetStudentCountApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/count`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 정보 수정
export async function patchStudentApi(
  data: PatchStudentApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 건강상태/주의사항 수정
export async function patchStudentOidHealthApi(
  data: PatchStudentOidHealthApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/${data.oid}/health`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 전출/취소
export async function patchStudentTransferApi(
  data: PatchStudentTransferApiForm[],
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/transfer`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 학생 등록
export async function postStudentApi(data: {
  list: PostStudentApiForm[];
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

// 엑셀로 학생 추가
export async function postStudentExcelApi(
  data: PostStudentExcelApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();

    // 파일 append
    if (data.file) {
      formData.append('file', data.file as Blob);
    } else if (data.fileList?.length) {
      data.fileList.forEach((file) => {
        if (file) formData.append('fileList', file as Blob);
      });
    }

    // gradeList를 query string으로 변환
    const gradeQuery =
      data.gradeList && data.gradeList.length
        ? data.gradeList
            .map((g) => `gradeList=${encodeURIComponent(g)}`)
            .join('&')
        : '';

    const queryString = [
      `schoolOid=${data.schoolOid}`,
      `schoolSub=${data.schoolSub}`,
      `type=${data.type}`,
      `year=${data.year}`,
      gradeQuery,
    ]
      .filter(Boolean)
      .join('&');

    // API 호출
    return await baseApi.post(`${url}/excel?${queryString}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  } catch (err: any) {
    return err?.response;
  }
}

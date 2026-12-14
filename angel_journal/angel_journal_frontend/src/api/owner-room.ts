import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetOwnerRoomSearchApiForm } from '../interface/owner-room';

const url = '/api/owner/room';

// 보건실 이용현황 검색
export async function getOwnerRoomSearchApi(
  data: GetOwnerRoomSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
      paramsSerializer: (params) => {
        // targets 배열을 ?targets=K&targets=E&targets=M 형식으로 직렬화
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((v) => searchParams.append(key, v));
          } else if (value !== null && value !== undefined) {
            searchParams.append(key, String(value));
          }
        });
        return searchParams.toString();
      },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// Excel 다운로드
export async function getOwnerRoomExcelDownloadApi(
  data: GetOwnerRoomSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      paramsSerializer: (params) => {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach(([key, value]) => {
          if (Array.isArray(value)) {
            value.forEach((v) => searchParams.append(key, v));
          } else if (value !== null && value !== undefined) {
            searchParams.append(key, String(value));
          }
        });
        return searchParams.toString();
      },
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

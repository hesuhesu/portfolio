import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetOwnerFrequencyExcelDownloadApiForm,
  GetOwnerFrequencySearchApiForm,
} from '../interface/owner-frequency';

const url = '/api/owner/frequency';

// 다빈도 약품현황 검색
export async function getOwnerFrequencySearchApi(
  data: GetOwnerFrequencySearchApiForm,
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

// 다빈도 약품현황 엑셀 다운로드
export async function getOwnerFrequencyExcelDownloadApi(
  data: GetOwnerFrequencyExcelDownloadApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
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

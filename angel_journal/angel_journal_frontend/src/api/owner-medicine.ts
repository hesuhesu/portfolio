import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetOwnerMedicineExcelDownloadApiForm,
  GetOwnerMedicineRequestApiForm,
  GetOwnerMedicineSearchApiForm,
  PatchOwnerMedicineRequestOidApiForm,
} from '../interface/owner-medicine';

const url = '/api/owner/medicine';

// 전국 약품별 이용현황 조회
export async function getOwnerMedicineSearchApi(
  data: GetOwnerMedicineSearchApiForm,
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

// 약품별 이용현황 엑셀 다운로드
export async function getOwnerMedicineExcelDownloadApi(
  data: GetOwnerMedicineExcelDownloadApiForm,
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

// 의약품 등록 요청 관리 목록 조회
export async function getOwnerMedicineRequestApi(
  data: GetOwnerMedicineRequestApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/request`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

// 의약품 등록 요청 정보 업데이트
export async function patchOwnerMedicineRequestOidApi(
  data: PatchOwnerMedicineRequestOidApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/request/${data.oid}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

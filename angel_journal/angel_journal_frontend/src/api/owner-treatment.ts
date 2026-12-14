import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetOwnerTreatmentSearchApiForm } from '../interface/owner-treatment';

const url = '/api/owner/treatment';

// 접속자 집계 검색
export async function getOwnerTreatmentSearchApi(
  data: GetOwnerTreatmentSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/search`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 기간별 처치 누적 집계 엑셀
export async function getOwnerTreatmentSearchExcelDownloadApi(
  data: GetOwnerTreatmentSearchApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel-download`, {
      params: data,
      responseType: 'arraybuffer',
    });
  } catch (err: any) {
    return err?.response;
  }
}


import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 기간별 처치 누적 집계 조회
 * GET /api/owner/treatment/search
 */
export async function getOwnerTreatmentSearchApi(
  data: GetOwnerTreatmentSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/treatment/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 기간별 처치 누적집계 엑셀 다운로드
 * GET /api/owner/treatment/excel-download
 */
export async function getOwnerTreatmentExcelDownloadApi(
  data: GetOwnerTreatmentExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/treatment/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerTreatmentSearchApiForm, GetOwnerTreatmentExcelDownloadApiForm } from './interface/AdminTreatmentStatistics';

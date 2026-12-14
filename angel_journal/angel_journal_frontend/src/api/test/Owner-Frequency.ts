
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 다빈도 약품현황 검색
 * GET /api/owner/frequency/search
 */
export async function getOwnerFrequencySearchApi(
  data: GetOwnerFrequencySearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/frequency/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 다빈도 약품현황 엑셀 다운로드
 * GET /api/owner/frequency/excel-download
 */
export async function getOwnerFrequencyExcelDownloadApi(
  data: GetOwnerFrequencyExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/frequency/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerFrequencySearchApiForm, GetOwnerFrequencyExcelDownloadApiForm } from './interface/Owner-Frequency';

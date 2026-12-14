
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 증상 계통별 통계 조회
 * GET /api/statistics/category/search
 */
export async function getStatisticsCategorySearchApi(
  data: GetStatisticsCategorySearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/category/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 질환(병명)별 집계 엑셀 다운로드
 * GET /api/statistics/category/excel-download
 */
export async function getStatisticsCategoryExcelDownloadApi(
  data: GetStatisticsCategoryExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/category/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStatisticsCategorySearchApiForm, GetStatisticsCategoryExcelDownloadApiForm } from './interface/통계-증상계통별';

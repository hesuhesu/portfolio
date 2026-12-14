
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 행사 통계 조회
 * GET /api/statistics/event
 */
export async function getStatisticsEventApi(
  data: GetStatisticsEventApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data.req,
  
  
};
 
const res = await baseApi.get(`/api/statistics/event`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 행사검색 집계 엑셀 다운로드
 * GET /api/statistics/event/excel-download
 */
export async function getStatisticsEventExcelDownloadApi(
  data: GetStatisticsEventExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/event/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStatisticsEventApiForm, GetStatisticsEventExcelDownloadApiForm } from './interface/EventStatistics';

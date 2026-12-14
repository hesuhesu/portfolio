
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 학년/반/월별 통계 조회
 * GET /api/statistics/grade/search
 */
export async function getStatisticsGradeSearchApi(
  data: GetStatisticsGradeSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/grade/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 학년 반 월별 집계 엑셀 다운로드
 * GET /api/statistics/grade/excel-download
 */
export async function getStatisticsGradeExcelDownloadApi(
  data: GetStatisticsGradeExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/grade/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStatisticsGradeSearchApiForm, GetStatisticsGradeExcelDownloadApiForm } from './interface/학년반월별통계';

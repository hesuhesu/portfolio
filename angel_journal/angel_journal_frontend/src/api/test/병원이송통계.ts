
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 병원 이송 통계 조회
 * GET /api/statistics/hospital/search
 */
export async function getStatisticsHospitalSearchApi(
  data: GetStatisticsHospitalSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/hospital/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 병원이송/건상상담 집계 엑셀 다운로드
 * GET /api/statistics/hospital/excel-download
 */
export async function getStatisticsHospitalExcelDownloadApi(
  data: GetStatisticsHospitalExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/hospital/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetStatisticsHospitalSearchApiForm, GetStatisticsHospitalExcelDownloadApiForm } from './interface/병원이송통계';

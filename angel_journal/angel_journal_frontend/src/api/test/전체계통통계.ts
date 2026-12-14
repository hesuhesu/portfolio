
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 통계 데이터 수기입력 수정
 * PUT /api/statistics/all/manual-input
 */
export async function putStatisticsAllManualInputApi(
  data: PutStatisticsAllManualInputApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/statistics/all/manual-input`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 통계 데이터 수기입력 삭제
 * DELETE /api/statistics/all/manual-input
 */
export async function deleteStatisticsAllManualInputApi(
  data: DeleteStatisticsAllManualInputApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.delete(
  `/api/statistics/all/manual-input`,
  data,
  {
    ...queryConfig,
    
  }
);
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 전체 계통 통계 검색
 * GET /api/statistics/all/search
 */
export async function getStatisticsAllSearchApi(
  data: GetStatisticsAllSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/all/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 전체 계통 집계 엑셀 다운로드
 * GET /api/statistics/all/excel-download
 */
export async function getStatisticsAllExcelDownloadApi(
  data: GetStatisticsAllExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/statistics/all/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutStatisticsAllManualInputApiForm, DeleteStatisticsAllManualInputApiForm, GetStatisticsAllSearchApiForm, GetStatisticsAllExcelDownloadApiForm } from './interface/전체계통통계';


import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 증상 Top 10 조회 - 특정 학교급 + 특정 카테고리
 * GET /api/owner/symptom/top10-by-target-category
 */
export async function getOwnerSymptomTop10ByTargetCategoryApi(
  data: GetOwnerSymptomTop10ByTargetCategoryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/top10-by-target-category`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 증상 Top 10 조회 - 특정 학교급 엑셀 다운로드
 * GET /api/owner/symptom/top10-by-target-category/excel-download
 */
export async function getOwnerSymptomTop10ByTargetCategoryExcelDownloadApi(
  data: GetOwnerSymptomTop10ByTargetCategoryExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/top10-by-target-category/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 증상 Top 10 조회 - 특정 지역
 * GET /api/owner/symptom/top10-by-region
 */
export async function getOwnerSymptomTop10ByRegionApi(
  data: GetOwnerSymptomTop10ByRegionApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/top10-by-region`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * "증상 Top 10 조회 - 특정 지역 엑셀 다운로드
 * GET /api/owner/symptom/top10-by-region/excel-download
 */
export async function getOwnerSymptomTop10ByRegionExcelDownloadApi(
  data: GetOwnerSymptomTop10ByRegionExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/top10-by-region/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 증상 Top 10 조회 - 전체 학교급 + 특정 카테고리
 * GET /api/owner/symptom/top10-by-category
 */
export async function getOwnerSymptomTop10ByCategoryApi(
  data: GetOwnerSymptomTop10ByCategoryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/top10-by-category`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 증상별 이용현황 조회
 * GET /api/owner/symptom/search
 */
export async function getOwnerSymptomSearchApi(
  data: GetOwnerSymptomSearchApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/search`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 기간별 병명 누적 집계 엑셀 다운로드
 * GET /api/owner/symptom/excel-download
 */
export async function getOwnerSymptomExcelDownloadApi(
  data: GetOwnerSymptomExcelDownloadApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/owner/symptom/excel-download`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { GetOwnerSymptomTop10ByTargetCategoryApiForm, GetOwnerSymptomTop10ByTargetCategoryExcelDownloadApiForm, GetOwnerSymptomTop10ByRegionApiForm, GetOwnerSymptomTop10ByRegionExcelDownloadApiForm, GetOwnerSymptomTop10ByCategoryApiForm, GetOwnerSymptomSearchApiForm, GetOwnerSymptomExcelDownloadApiForm } from './interface/증상별집계';

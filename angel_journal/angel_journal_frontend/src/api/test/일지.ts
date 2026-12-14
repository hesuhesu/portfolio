
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 메인페이지 메모 배너 내용 수정
 * PUT /api/diary/banner-content
 */
export async function putDiaryBannerContentApi(
  data: PutDiaryBannerContentApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.put(
  `/api/diary/banner-content`,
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
 * 특정 날짜 일지 조회
 * GET /api/diary
 */
export async function getDiaryApi(
  data: GetDiaryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 특정 날짜 일지 등록
 * POST /api/diary
 */
export async function postDiaryApi(
  data: PostDiaryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  
  
  
};
 
const res = await baseApi.post(
  `/api/diary`,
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
 * 증상계통별 일일 집계
 * GET /api/diary/{diaryOid}/daily-report
 */
export async function getDiaryDiaryOidDailyReportApi(
  data: GetDiaryDiaryOidDailyReportApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/diary/${data.diaryOid}/daily-report`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { PutDiaryBannerContentApiForm, GetDiaryApiForm, PostDiaryApiForm, GetDiaryDiaryOidDailyReportApiForm } from './interface/일지';

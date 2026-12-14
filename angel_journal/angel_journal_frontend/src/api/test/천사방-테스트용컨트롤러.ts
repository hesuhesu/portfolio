
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 최근 계획서식 게시글 목록 조회
 * GET /api/1004-bang/board/plan-form/summary
 */
export async function get1004BangBoardPlanFormSummaryApi(
  data: Get1004BangBoardPlanFormSummaryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/1004-bang/board/plan-form/summary`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

/**
 * 최근 의약품 QnA 게시글 목록 조회
 * GET /api/1004-bang/board/drug-qna/summary
 */
export async function get1004BangBoardDrugQnaSummaryApi(
  data: Get1004BangBoardDrugQnaSummaryApiForm
): Promise<DefaultResType> {
  try {
    

   const queryConfig = {
  params: data,
  
  
};
 
const res = await baseApi.get(`/api/1004-bang/board/drug-qna/summary`, {
  ...queryConfig,
  
});
return res;

  } catch (err: any) {
    return err;
  }
}

import { Get1004BangBoardPlanFormSummaryApiForm, Get1004BangBoardDrugQnaSummaryApiForm } from './interface/천사방-테스트용컨트롤러';

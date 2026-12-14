import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/1004-bang/board';

// 최근 계획서식 게시글 목록 조회
export async function get1004bangBoardPlanFormSummaryApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/plan-form/summary`, {
      params: { size: 3 },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 최근 의약품 QnA 게시글 목록 조회
export async function get1004bangBoardDrugQnaSummaryApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/drug-qna/summary`, {
      params: { size: 3 },
    });
  } catch (err: any) {
    return err?.response;
  }
}

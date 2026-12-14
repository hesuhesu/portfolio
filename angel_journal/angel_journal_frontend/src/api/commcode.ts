import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { GetCommcodeSolutionApiForm } from '../interface/commcode';

const url = '/api/commcode';

/**
 *
 * @param AS: 병설구분
 * @param BROWSER: 브라우저
 * @param COUNTRY: 국가
 * @param JB: 직업
 * @param REGION: 지역
 * @param SC: 증상계통
 * @param ST: 재고입력구분
 * @param TR: 처치코드
 * @param WK: 직원구분
 * @param WT: 직장구분
 * @returns
 */

// 특정 카테고리 공통목록 조회
export async function getCommcodeApi(
  category: string | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, {
      params: { category },
    });
  } catch (err: any) {
    return err?.response;
  }
}

// 처치 목록 조회
export async function getCommcodeSolutionApi(
  data: GetCommcodeSolutionApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/solution`, {
      params: data,
    });
  } catch (err: any) {
    return err?.response;
  }
}

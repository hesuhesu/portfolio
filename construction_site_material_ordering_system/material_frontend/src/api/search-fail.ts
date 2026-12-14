import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/search/fail';

/**
 * 검색 실패 리스트 조회
 * GET /api/search/fail
 */
export async function getSearchFailApi({
  limit,
  pageNo,
}: {
  limit: number;
  pageNo: number;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: { limit, pageNo } });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 검색 실패 리스트 조회
 * GET /api/search/fail
 */
export async function getSearchFailSiteApi({
  limit,
  pageNo,
  siteIds,
}: {
  limit: number;
  pageNo: number;
  siteIds: number[];
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/site?siteIds=${siteIds[0]}`, {
      params: { limit, pageNo },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 검색 실패 리스트 엑셀 다운로드
 * GET /api/search/fail/excel/download
 */
export async function getSearchFailExcelDownloadApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/excel/download`, {
      responseType: 'blob',
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장별 검색 실패 리스트 엑셀 다운로드
 * GET /api/search/fail/excel/download/site
 */
export async function getSearchFailExcelDownloadSiteApi(
  siteIds: number[],
): Promise<DefaultResType> {
  try {
    return await baseApi.get(
      `${url}/excel/download/site?siteIds=${siteIds.join(',')}`,
      {
        responseType: 'blob',
      },
    );
  } catch (err: any) {
    return err?.response;
  }
}

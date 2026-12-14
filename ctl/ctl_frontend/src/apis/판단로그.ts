import {
  GetSpecialsDecisionLogsApiForm,
  GetSpecialsDecisionLogsExportApiForm,
  GetSpecialsDecisionLogsIdApiForm,
} from '../interfaces/판단로그';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';
import { handleBlob } from './util/blob';

/**
 * 판단로그 목록 조회
 * GET /api/specials/decision-logs
 */
export async function getSpecialsDecisionLogsApi(
  data?: GetSpecialsDecisionLogsApiForm,
): Promise<DefaultResType> {
  try {
    const { searchField, ...rest } = data ?? {};
    const searchFieldParam = serializeSearchFieldParam(searchField);

    const queryConfig = {
      params: {
        ...rest,
        ...(searchFieldParam ? { searchField: searchFieldParam } : {}),
      },
    };

    return await baseApi.get(`/api/specials/decision-logs`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 판단로그 목록 엑셀 추출
 * GET /api/specials/decision-logs/export
 */
// @preserve-start
export async function getSpecialsDecisionLogsExportApi(
  data?: GetSpecialsDecisionLogsExportApiForm,
): Promise<Blob> {
  try {
    const res = await baseApi.get(`/api/specials/decision-logs/export`, {
      params: data ? { ...data } : undefined,
      responseType: 'blob',
    });
    return await handleBlob(res);
  } catch (err: any) {
    if (err?.response) {
      throw await handleBlob(err.response);
    }
    throw err;
  }
}
// @preserve-end

/**
 * 판단로그 상세 조회
 * GET /api/specials/decision-logs/{id}
 */
export async function getSpecialsDecisionLogsIdApi(
  data?: GetSpecialsDecisionLogsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/specials/decision-logs/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
